using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Shinec.Api.Data;

namespace Shinec.Api.Controllers;

[ApiController]
[Route("api/v1/land-plots")]
public sealed class LandPlotsController(ShinecDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> List([FromQuery] int page = 1, CancellationToken ct = default)
        => await Page(page, false, ct);

    [HttpGet("manage/all")]
    [Authorize(Roles = "Admin,Editor")]
    public async Task<IActionResult> Manage([FromQuery] int page = 1, CancellationToken ct = default)
        => await Page(page, true, ct);

    private async Task<IActionResult> Page(int page, bool manage, CancellationToken ct)
    {
        if (page < 1 || page > 100000) return BadRequest();
        const int pageSize = 25;
        var query = db.LandPlots.AsNoTracking().Where(plot => !plot.Deleted && (manage || plot.Published));
        return Ok(new {
            items = await query.OrderBy(plot => plot.Id).Skip((page - 1) * pageSize).Take(pageSize)
                .Select(plot => new { plot.Id, plot.Name, plot.Area, plot.Purpose, plot.Status, plot.Published }).ToListAsync(ct),
            total = await query.CountAsync(ct), page, pageSize
        });
    }

    [HttpPost]
    [Authorize(Roles = "Admin,Editor")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(SaveLandPlotRequest request, CancellationToken ct)
    {
        if (!Valid(request)) return BadRequest();
        var plot = new LandPlot { Name = request.Name.Trim(), Status = request.Status };
        Apply(plot, request);
        db.LandPlots.Add(plot);
        await db.SaveChangesAsync(ct);
        return StatusCode(StatusCodes.Status201Created, new { plot.Id });
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin,Editor")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Update(int id, SaveLandPlotRequest request, CancellationToken ct)
    {
        if (!Valid(request)) return BadRequest();
        var plot = await db.LandPlots.SingleOrDefaultAsync(item => item.Id == id && !item.Deleted, ct);
        if (plot is null) return NotFound();
        Apply(plot, request);
        await db.SaveChangesAsync(ct);
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin,Editor")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Delete(int id, CancellationToken ct)
    {
        var plot = await db.LandPlots.SingleOrDefaultAsync(item => item.Id == id && !item.Deleted, ct);
        if (plot is null) return NotFound();
        plot.Deleted = true;
        await db.SaveChangesAsync(ct);
        return NoContent();
    }

    private static bool Valid(SaveLandPlotRequest request)
        => request.Status is "Đang cập nhật" or "Theo quy hoạch" or "Sẵn sàng cho thuê" or "Đã cho thuê";

    private static void Apply(LandPlot plot, SaveLandPlotRequest request)
    {
        plot.Name = request.Name.Trim();
        plot.Area = request.Area?.Trim();
        plot.Purpose = request.Purpose?.Trim();
        plot.Status = request.Status;
        plot.Published = request.Published;
    }
}

public sealed record SaveLandPlotRequest(
    [Required, StringLength(200)] string Name,
    [StringLength(120)] string? Area,
    [StringLength(500)] string? Purpose,
    [Required, StringLength(30)] string Status,
    bool Published);
