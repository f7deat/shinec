using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Shinec.Api.Data;

namespace Shinec.Api.Controllers;

[ApiController]
[Route("api/v1/posts")]
public sealed class PostsController(ShinecDbContext db) : ControllerBase
{
    private static readonly string[] Categories = ["Dự án", "Hoạt động", "ESG", "Tuyển dụng", "Thông báo"];

    [HttpGet]
    public async Task<IActionResult> PublicList([FromQuery] int page = 1, [FromQuery] string? category = null, [FromQuery] string? search = null, CancellationToken ct = default)
    {
        if (page < 1 || page > 100000 || search?.Length > 120 || category?.Length > 30) return BadRequest();
        var query = db.Posts.AsNoTracking().Where(post => !post.Deleted && post.Published);
        if (!string.IsNullOrWhiteSpace(category)) query = query.Where(post => post.Category == category);
        if (!string.IsNullOrWhiteSpace(search)) query = query.Where(post => post.Title.Contains(search));
        const int pageSize = 9;
        var total = await query.CountAsync(ct);
        var items = await query.OrderByDescending(post => post.PublishedAt)
            .Skip((page - 1) * pageSize).Take(pageSize)
            .Select(post => new { post.Title, post.Slug, post.Summary, post.Category, post.PublishedAt })
            .ToListAsync(ct);
        return Ok(new { items, total, page, pageSize });
    }

    [HttpGet("{slug}")]
    public async Task<IActionResult> PublicDetail(string slug, CancellationToken ct)
    {
        var post = await db.Posts.AsNoTracking()
            .Where(item => !item.Deleted && item.Published && item.Slug == slug)
            .Select(item => new { item.Title, item.Slug, item.Summary, item.Body, item.Category, item.PublishedAt })
            .SingleOrDefaultAsync(ct);
        return post is null ? NotFound() : Ok(post);
    }

    [HttpGet("manage/all")]
    [Authorize(Roles = "Admin,Editor")]
    public async Task<IActionResult> ManageList([FromQuery] int page = 1, CancellationToken ct = default)
    {
        if (page < 1 || page > 100000) return BadRequest();
        const int pageSize = 25;
        var query = db.Posts.AsNoTracking().Where(post => !post.Deleted);
        return Ok(new {
            items = await query.OrderByDescending(post => post.UpdatedAt).Skip((page - 1) * pageSize).Take(pageSize).ToListAsync(ct),
            total = await query.CountAsync(ct), page, pageSize
        });
    }

    [HttpPost]
    [Authorize(Roles = "Admin,Editor")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create([FromBody] SavePostRequest request, CancellationToken ct)
    {
        if (!Valid(request)) return BadRequest();
        if (await db.Posts.AnyAsync(post => post.Slug == request.Slug, ct))
            return Conflict(new ProblemDetails { Title = "Slug đã tồn tại", Status = 409 });
        var post = new Post { Title = request.Title.Trim(), Slug = request.Slug, Summary = request.Summary.Trim(), Body = request.Body.Trim(), Category = request.Category };
        Apply(post, request);
        db.Posts.Add(post);
        await db.SaveChangesAsync(ct);
        return StatusCode(StatusCodes.Status201Created, new { post.Id });
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin,Editor")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Update(int id, [FromBody] SavePostRequest request, CancellationToken ct)
    {
        if (!Valid(request)) return BadRequest();
        var post = await db.Posts.SingleOrDefaultAsync(post => post.Id == id && !post.Deleted, ct);
        if (post is null) return NotFound();
        if (await db.Posts.AnyAsync(item => item.Id != id && item.Slug == request.Slug, ct))
            return Conflict(new ProblemDetails { Title = "Slug đã tồn tại", Status = 409 });
        Apply(post, request);
        await db.SaveChangesAsync(ct);
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin,Editor")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Delete(int id, CancellationToken ct)
    {
        var post = await db.Posts.SingleOrDefaultAsync(post => post.Id == id && !post.Deleted, ct);
        if (post is null) return NotFound();
        post.Deleted = true;
        post.UpdatedAt = DateTimeOffset.UtcNow;
        await db.SaveChangesAsync(ct);
        return NoContent();
    }

    private static bool Valid(SavePostRequest request)
        => ContentValidation.IsSlug(request.Slug) && Categories.Contains(request.Category);

    private static void Apply(Post post, SavePostRequest request)
    {
        post.Title = request.Title.Trim();
        post.Slug = request.Slug;
        post.Summary = request.Summary.Trim();
        post.Body = request.Body.Trim();
        post.Category = request.Category;
        post.PublishedAt = request.Published ? post.PublishedAt ?? DateTimeOffset.UtcNow : null;
        post.Published = request.Published;
        post.UpdatedAt = DateTimeOffset.UtcNow;
    }

}

public sealed record SavePostRequest(
    [Required, StringLength(200)] string Title,
    [Required, StringLength(160)] string Slug,
    [Required, StringLength(500)] string Summary,
    [Required, StringLength(50000)] string Body,
    [Required, StringLength(30)] string Category,
    bool Published);
