using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Shinec.Api.Data;

namespace Shinec.Api.Controllers;

[ApiController]
[Route("api/v1/services")]
public sealed class ServicesController(ShinecDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> List([FromQuery] int page = 1, CancellationToken ct = default)
    {
        if (page < 1 || page > 100000) return BadRequest();
        const int pageSize = 25;
        var query = db.Services.AsNoTracking().Where(service => !service.Deleted && service.Published);
        return Ok(new {
            items = await query.OrderBy(service => service.Id).Skip((page - 1) * pageSize).Take(pageSize)
                .Select(service => new { service.Name, service.Slug, service.Summary, service.Status }).ToListAsync(ct),
            total = await query.CountAsync(ct), page, pageSize
        });
    }

    [HttpGet("{slug}")]
    public async Task<IActionResult> Detail(string slug, CancellationToken ct)
    {
        var service = await db.Services.AsNoTracking()
            .Where(item => !item.Deleted && item.Published && item.Slug == slug)
            .Select(item => new { item.Name, item.Slug, item.Summary, item.Description, item.Status })
            .SingleOrDefaultAsync(ct);
        return service is null ? NotFound() : Ok(service);
    }

    [HttpGet("manage/all")]
    [Authorize(Roles = "Admin,Editor")]
    public async Task<IActionResult> Manage([FromQuery] int page = 1, CancellationToken ct = default)
    {
        if (page < 1 || page > 100000) return BadRequest();
        const int pageSize = 25;
        var query = db.Services.AsNoTracking().Where(service => !service.Deleted);
        return Ok(new {
            items = await query.OrderBy(service => service.Id).Skip((page - 1) * pageSize).Take(pageSize).ToListAsync(ct),
            total = await query.CountAsync(ct), page, pageSize
        });
    }

    [HttpPost]
    [Authorize(Roles = "Admin,Editor")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(SaveServiceRequest request, CancellationToken ct)
    {
        if (!Valid(request)) return BadRequest();
        if (await db.Services.AnyAsync(service => service.Slug == request.Slug, ct))
            return Conflict(new ProblemDetails { Title = "Slug đã tồn tại", Status = 409 });
        var service = new Service { Name = request.Name.Trim(), Slug = request.Slug, Status = request.Status };
        Apply(service, request);
        db.Services.Add(service);
        await db.SaveChangesAsync(ct);
        return StatusCode(StatusCodes.Status201Created, new { service.Id });
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin,Editor")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Update(int id, SaveServiceRequest request, CancellationToken ct)
    {
        if (!Valid(request)) return BadRequest();
        var service = await db.Services.SingleOrDefaultAsync(item => item.Id == id && !item.Deleted, ct);
        if (service is null) return NotFound();
        if (await db.Services.AnyAsync(item => item.Id != id && item.Slug == request.Slug, ct))
            return Conflict(new ProblemDetails { Title = "Slug đã tồn tại", Status = 409 });
        Apply(service, request);
        await db.SaveChangesAsync(ct);
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin,Editor")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Delete(int id, CancellationToken ct)
    {
        var service = await db.Services.SingleOrDefaultAsync(item => item.Id == id && !item.Deleted, ct);
        if (service is null) return NotFound();
        service.Deleted = true;
        await db.SaveChangesAsync(ct);
        return NoContent();
    }

    private static bool Valid(SaveServiceRequest request)
        => ContentValidation.IsSlug(request.Slug) &&
           request.Status is "Theo quy hoạch" or "Đang cập nhật" or "Đang vận hành" or "Sẵn sàng cho thuê";

    private static void Apply(Service service, SaveServiceRequest request)
    {
        service.Name = request.Name.Trim();
        service.Slug = request.Slug;
        service.Summary = request.Summary?.Trim();
        service.Description = request.Description?.Trim();
        service.Status = request.Status;
        service.Published = request.Published;
    }
}

public sealed record SaveServiceRequest(
    [Required, StringLength(200)] string Name,
    [Required, StringLength(160)] string Slug,
    [StringLength(500)] string? Summary,
    [StringLength(10000)] string? Description,
    [Required, StringLength(30)] string Status,
    bool Published);
