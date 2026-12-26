using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Shinec.Api.Data;

namespace Shinec.Api.Controllers;

[ApiController]
[Route("api/v1/audit-logs")]
[Authorize(Roles = "Admin")]
public sealed class AuditLogsController(ShinecDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> List([FromQuery] int page = 1, CancellationToken cancellationToken = default)
    {
        if (page < 1 || page > 100000) return BadRequest();
        const int pageSize = 25;
        var query = db.AuditLogs.AsNoTracking().OrderByDescending(log => log.CreatedAt).ThenByDescending(log => log.Id);
        var items = await query.Skip((page - 1) * pageSize).Take(pageSize)
            .Select(log => new {
                log.Id, log.Action, log.EntityType, log.EntityId, log.CreatedAt,
                ActorEmail = db.Users.Where(user => user.Id == log.ActorUserId).Select(user => user.Email).FirstOrDefault(),
                log.ActorUserId
            }).ToListAsync(cancellationToken);
        return Ok(new { items, total = await query.CountAsync(cancellationToken), page, pageSize });
    }
}
