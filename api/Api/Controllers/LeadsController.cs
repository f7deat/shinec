using System.ComponentModel.DataAnnotations;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using Shinec.Api.Data;
using Shinec.Api.Exports;

namespace Shinec.Api.Controllers;

[ApiController]
[Route("api/v1/leads")]
public sealed class LeadsController(ShinecDbContext db, UserManager<IdentityUser> users) : ControllerBase
{
    [HttpGet]
    [Authorize(Roles = "Admin,Sales")]
    public async Task<IActionResult> GetAll([FromQuery] int page = 1, CancellationToken cancellationToken = default)
    {
        if (page < 1 || page > 100000) return BadRequest();
        const int pageSize = 25;
        var query = db.ContactLeads.AsNoTracking().OrderByDescending(lead => lead.CreatedAt).ThenByDescending(lead => lead.Id);
        var total = await query.CountAsync(cancellationToken);
        var items = await query.Skip((page - 1) * pageSize).Take(pageSize)
            .Select(lead => new {
                lead.Id, lead.Name, lead.Company, lead.Email, lead.Phone, lead.Industry, lead.Area,
                lead.ExpectedTime, lead.Message, lead.Status, lead.Notes, lead.HandlingVersion,
                AssignedToEmail = lead.AssignedTo != null ? lead.AssignedTo.Email : null,
                lead.CreatedAt
            }).ToListAsync(cancellationToken);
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
        if (lead.Status == request.Status) return NoContent();
        lead.Status = request.Status;
        lead.HandlingVersion = Guid.NewGuid();
        RecordAudit("lead.status.updated", lead.Id);
        try { await db.SaveChangesAsync(cancellationToken); }
        catch (DbUpdateConcurrencyException) { return ConflictProblem(); }
        return NoContent();
    }

    [HttpPatch("{id:int}/handling")]
    [Authorize(Roles = "Admin,Sales")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> UpdateHandling(int id, [FromBody] UpdateLeadHandlingRequest request, CancellationToken cancellationToken)
    {
        var lead = await db.ContactLeads.FindAsync([id], cancellationToken);
        if (lead is null) return NotFound();
        if (lead.HandlingVersion != request.HandlingVersion) return ConflictProblem();

        string? assignedId = null;
        if (!string.IsNullOrWhiteSpace(request.AssignedToEmail))
        {
            var assignee = await users.FindByEmailAsync(request.AssignedToEmail.Trim());
            if (assignee is null || !(await users.IsInRoleAsync(assignee, "Admin") || await users.IsInRoleAsync(assignee, "Sales")))
                return BadRequest(new ProblemDetails { Title = "Người phụ trách phải là tài khoản Admin hoặc Sales.", Status = 400 });
            assignedId = assignee.Id;
        }

        lead.AssignedToUserId = assignedId;
        lead.Notes = string.IsNullOrWhiteSpace(request.Notes) ? null : request.Notes.Trim();
        lead.HandlingVersion = Guid.NewGuid();
        RecordAudit("lead.handling.updated", lead.Id);
        try { await db.SaveChangesAsync(cancellationToken); }
        catch (DbUpdateConcurrencyException) { return ConflictProblem(); }
        return NoContent();
    }

    [HttpPost("export")]
    [Authorize(Roles = "Admin,Sales")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Export(CancellationToken cancellationToken)
    {
        var query = db.ContactLeads.AsNoTracking().OrderByDescending(lead => lead.CreatedAt).ThenByDescending(lead => lead.Id)
            .Select(lead => new LeadExportRow(
                lead.Id, lead.Name, lead.Company, lead.Email, lead.Phone, lead.Industry, lead.Area,
                lead.ExpectedTime, lead.Message, lead.Status,
                lead.AssignedTo != null ? lead.AssignedTo.Email : null, lead.Notes, lead.CreatedAt, lead.ConsentAt));
        var workbook = await LeadExcelExporter.CreateAsync(query.AsAsyncEnumerable(), cancellationToken);
        RecordAudit("lead.exported", null);
        await db.SaveChangesAsync(cancellationToken);
        Response.Headers.CacheControl = "no-store";
        Response.Headers.XContentTypeOptions = "nosniff";
        return File(workbook, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "yeu-cau-tu-van.xlsx");
    }

    private void RecordAudit(string action, int? id)
    {
        var actorId = User.FindFirstValue(ClaimTypes.NameIdentifier)
            ?? throw new InvalidOperationException("Authenticated user has no identifier.");
        db.AuditLogs.Add(new AuditLog {
            ActorUserId = actorId, Action = action, EntityType = "ContactLead", EntityId = id,
            CreatedAt = DateTimeOffset.UtcNow
        });
    }

    private ObjectResult ConflictProblem() => Conflict(new ProblemDetails {
        Title = "Dữ liệu đã thay đổi. Vui lòng tải lại trước khi lưu.", Status = StatusCodes.Status409Conflict
    });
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

public sealed record UpdateLeadHandlingRequest(
    [EmailAddress, StringLength(254)] string? AssignedToEmail,
    [StringLength(4000)] string? Notes,
    [Required] Guid? HandlingVersion);
