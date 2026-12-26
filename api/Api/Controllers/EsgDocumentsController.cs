using System.ComponentModel.DataAnnotations;
using System.Text;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Shinec.Api.Data;

namespace Shinec.Api.Controllers;

[ApiController]
[Route("api/v1/esg-documents")]
public sealed class EsgDocumentsController(ShinecDbContext db) : ControllerBase
{
    private const int MaxPdfBytes = 5 * 1024 * 1024;
    private static readonly byte[] PdfHeader = "%PDF-"u8.ToArray();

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
        var query = db.EsgDocuments.AsNoTracking().Where(document => !document.Deleted && (manage || document.Published));
        return Ok(new {
            items = await query.OrderByDescending(document => document.CreatedAt)
                .Skip((page - 1) * pageSize).Take(pageSize)
                .Select(document => new { document.Id, document.Title, document.CreatedAt, document.Published })
                .ToListAsync(ct),
            total = await query.CountAsync(ct), page, pageSize
        });
    }

    [HttpGet("{id:int}/download")]
    public async Task<IActionResult> Download(int id, CancellationToken ct)
    {
        var document = await db.EsgDocuments.AsNoTracking()
            .Where(item => item.Id == id && item.Published && !item.Deleted)
            .Select(item => new { item.Content }).SingleOrDefaultAsync(ct);
        if (document is null) return NotFound();
        Response.Headers.XContentTypeOptions = "nosniff";
        return File(document.Content, "application/pdf", $"esg-{id}.pdf");
    }

    [HttpPost]
    [Authorize(Roles = "Admin,Editor")]
    [ValidateAntiForgeryToken]
    [RequestSizeLimit(MaxPdfBytes + 65536)]
    public async Task<IActionResult> Create([FromForm] UploadEsgDocumentRequest request, CancellationToken ct)
    {
        var file = request.File;
        if (file.Length < PdfHeader.Length || file.Length > MaxPdfBytes ||
            !string.Equals(Path.GetExtension(file.FileName), ".pdf", StringComparison.OrdinalIgnoreCase) ||
            !string.Equals(file.ContentType, "application/pdf", StringComparison.OrdinalIgnoreCase))
            return BadRequest(new ProblemDetails { Title = "Tài liệu phải là tệp PDF không quá 5 MiB.", Status = 400 });

        await using var stream = new MemoryStream((int)file.Length);
        await file.CopyToAsync(stream, ct);
        var content = stream.ToArray();
        if (content.Length != file.Length || !content.AsSpan().StartsWith(PdfHeader) ||
            !Encoding.ASCII.GetString(content.AsSpan(Math.Max(0, content.Length - 1024))).Contains("%%EOF", StringComparison.Ordinal))
            return BadRequest(new ProblemDetails { Title = "Tệp PDF không hợp lệ.", Status = 400 });

        var document = new EsgDocument {
            Title = request.Title.Trim(), Content = content,
            CreatedAt = DateTimeOffset.UtcNow, Published = request.Published
        };
        db.EsgDocuments.Add(document);
        await db.SaveChangesAsync(ct);
        return StatusCode(StatusCodes.Status201Created, new { document.Id });
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin,Editor")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Update(int id, SaveEsgDocumentRequest request, CancellationToken ct)
    {
        var document = await db.EsgDocuments.SingleOrDefaultAsync(item => item.Id == id && !item.Deleted, ct);
        if (document is null) return NotFound();
        document.Title = request.Title.Trim();
        document.Published = request.Published;
        await db.SaveChangesAsync(ct);
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin,Editor")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Delete(int id, CancellationToken ct)
    {
        var document = await db.EsgDocuments.SingleOrDefaultAsync(item => item.Id == id && !item.Deleted, ct);
        if (document is null) return NotFound();
        document.Deleted = true;
        await db.SaveChangesAsync(ct);
        return NoContent();
    }
}

public sealed class UploadEsgDocumentRequest
{
    [Required, StringLength(200)] public required string Title { get; set; }
    [Required] public required IFormFile File { get; set; }
    public bool Published { get; set; }
}

public sealed record SaveEsgDocumentRequest([Required, StringLength(200)] string Title, bool Published);
