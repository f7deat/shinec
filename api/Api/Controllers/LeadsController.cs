using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using Shinec.Api.Data;

namespace Shinec.Api.Controllers;

[ApiController]
[Route("api/v1/leads")]
public sealed class LeadsController(ShinecDbContext db) : ControllerBase
{
    [HttpGet]
    [Authorize(Roles = "Admin,Sales")]
    public async Task<IActionResult> GetAll([FromQuery] int page = 1, CancellationToken cancellationToken = default)
    {
        if (page < 1 || page > 100000) return BadRequest();
        const int pageSize = 25;
        var query = db.ContactLeads.AsNoTracking().OrderByDescending(lead => lead.CreatedAt);
        var total = await query.CountAsync(cancellationToken);
        var items = await query.Skip((page - 1) * pageSize).Take(pageSize).ToListAsync(cancellationToken);
        return Ok(new { items, total, page, pageSize });
    }

    [HttpPost]
    [EnableRateLimiting("lead")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create([FromBody] ContactLeadRequest request, CancellationToken cancellationToken)
    {
        if (!request.Consent)
            return ValidationProblem(new ValidationProblemDetails(
                new Dictionary<string, string[]> { ["consent"] = ["Consent is required."] }));

        var now = DateTimeOffset.UtcNow;
        db.ContactLeads.Add(new ContactLead
        {
            Name = request.Name.Trim(), Company = request.Company?.Trim(),
            Email = request.Email.Trim(), Phone = request.Phone.Trim(),
            Industry = request.Industry?.Trim(), Area = request.Area?.Trim(),
            ExpectedTime = request.ExpectedTime?.Trim(), Message = request.Message?.Trim(),
            CreatedAt = now, ConsentAt = now
        });
        await db.SaveChangesAsync(cancellationToken);
        return Accepted();
    }

    [HttpPatch("{id:int}/status")]
    [Authorize(Roles = "Admin,Sales")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] UpdateLeadStatusRequest request, CancellationToken cancellationToken)
    {
        if (request.Status is not ("Mới" or "Đang xử lý" or "Hoàn thành"))
            return BadRequest();
        var lead = await db.ContactLeads.FindAsync([id], cancellationToken);
        if (lead is null) return NotFound();
        lead.Status = request.Status;
        await db.SaveChangesAsync(cancellationToken);
        return NoContent();
    }
}

public sealed record ContactLeadRequest(
    [Required, StringLength(120)] string Name,
    [StringLength(200)] string? Company,
    [Required, EmailAddress, StringLength(254)] string Email,
    [Required, StringLength(40)] string Phone,
    [StringLength(200)] string? Industry,
    [StringLength(120)] string? Area,
    [StringLength(120)] string? ExpectedTime,
    [StringLength(4000)] string? Message,
    bool Consent);

public sealed record UpdateLeadStatusRequest([Required] string Status);
