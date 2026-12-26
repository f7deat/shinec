using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Shinec.Api.Data;

namespace Shinec.Api.Controllers;

[ApiController]
[Route("api/v1/esg-metrics")]
public sealed class EsgMetricsController(ShinecDbContext db) : ControllerBase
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
        var query = db.EsgMetrics.AsNoTracking().Where(metric => !metric.Deleted && (manage || metric.Published));
        return Ok(new {
            items = await query.OrderBy(metric => metric.Id).Skip((page - 1) * pageSize).Take(pageSize)
                .Select(metric => new {
                    metric.Id, metric.Name, metric.Pillar, metric.Target, metric.Actual,
                    metric.ReportingPeriod, metric.Source, metric.Published
                }).ToListAsync(ct),
            total = await query.CountAsync(ct), page, pageSize
        });
    }

    [HttpPost]
    [Authorize(Roles = "Admin,Editor")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(SaveEsgMetricRequest request, CancellationToken ct)
    {
        if (!Valid(request)) return BadRequest();
        var metric = new EsgMetric { Name = request.Name.Trim(), Pillar = request.Pillar };
        Apply(metric, request);
        db.EsgMetrics.Add(metric);
        await db.SaveChangesAsync(ct);
        return StatusCode(StatusCodes.Status201Created, new { metric.Id });
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin,Editor")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Update(int id, SaveEsgMetricRequest request, CancellationToken ct)
    {
        if (!Valid(request)) return BadRequest();
        var metric = await db.EsgMetrics.SingleOrDefaultAsync(item => item.Id == id && !item.Deleted, ct);
        if (metric is null) return NotFound();
        Apply(metric, request);
        await db.SaveChangesAsync(ct);
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin,Editor")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Delete(int id, CancellationToken ct)
    {
        var metric = await db.EsgMetrics.SingleOrDefaultAsync(item => item.Id == id && !item.Deleted, ct);
        if (metric is null) return NotFound();
        metric.Deleted = true;
        await db.SaveChangesAsync(ct);
        return NoContent();
    }

    private static bool Valid(SaveEsgMetricRequest request) => request.Pillar is "E" or "S" or "G";

    private static void Apply(EsgMetric metric, SaveEsgMetricRequest request)
    {
        metric.Name = request.Name.Trim();
        metric.Pillar = request.Pillar;
        metric.Target = request.Target?.Trim();
        metric.Actual = request.Actual?.Trim();
        metric.ReportingPeriod = request.ReportingPeriod?.Trim();
        metric.Source = request.Source?.Trim();
        metric.Published = request.Published;
    }
}

public sealed record SaveEsgMetricRequest(
    [Required, StringLength(200)] string Name,
    [Required, StringLength(1)] string Pillar,
    [StringLength(120)] string? Target,
    [StringLength(120)] string? Actual,
    [StringLength(120)] string? ReportingPeriod,
    [StringLength(300)] string? Source,
    bool Published);
