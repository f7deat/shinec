using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Shinec.Api.Data;

public sealed class ShinecDbContext(DbContextOptions<ShinecDbContext> options) : IdentityDbContext(options)
{
    public DbSet<ContactLead> ContactLeads => Set<ContactLead>();
    public DbSet<Post> Posts => Set<Post>();
    public DbSet<Service> Services => Set<Service>();
    public DbSet<EsgMetric> EsgMetrics => Set<EsgMetric>();
    public DbSet<EsgDocument> EsgDocuments => Set<EsgDocument>();
    public DbSet<LandPlot> LandPlots => Set<LandPlot>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);
        builder.Entity<ContactLead>().HasIndex(lead => lead.CreatedAt);
        builder.Entity<ContactLead>()
            .HasOne(lead => lead.AssignedTo)
            .WithMany()
            .HasForeignKey(lead => lead.AssignedToUserId)
            .OnDelete(DeleteBehavior.SetNull);
        builder.Entity<AuditLog>().HasIndex(log => log.CreatedAt);
        builder.Entity<Post>().HasIndex(post => post.Slug).IsUnique();
        builder.Entity<Service>().HasIndex(service => service.Slug).IsUnique();
        builder.Entity<Service>().HasData(
            new Service { Id = 1, Name = "Cho thuê đất công nghiệp đã có hạ tầng", Slug = "dat-cong-nghiep", Status = "Theo quy hoạch", Published = true },
            new Service { Id = 2, Name = "Nhà xưởng, văn phòng cho thuê", Slug = "nha-xuong-van-phong", Status = "Theo quy hoạch", Published = true },
            new Service { Id = 3, Name = "Cấp điện, nước và xử lý nước thải", Slug = "dien-nuoc-xu-ly-nuoc-thai", Status = "Theo quy hoạch", Published = true },
            new Service { Id = 4, Name = "Logistics", Slug = "logistics", Status = "Theo quy hoạch", Published = true },
            new Service { Id = 5, Name = "Dịch vụ thương mại, ngân hàng", Slug = "thuong-mai-ngan-hang", Status = "Theo quy hoạch", Published = true },
            new Service { Id = 6, Name = "Không gian làm việc chung, đào tạo thực nghiệm", Slug = "khong-gian-lam-viec-dao-tao", Status = "Theo quy hoạch", Published = true },
            new Service { Id = 7, Name = "Hỗ trợ thủ tục đầu tư", Slug = "ho-tro-dau-tu", Status = "Theo quy hoạch", Published = true });
    }

}

public sealed class Service
{
    public int Id { get; set; }
    [MaxLength(200)] public required string Name { get; set; }
    [MaxLength(160)] public required string Slug { get; set; }
    [MaxLength(500)] public string? Summary { get; set; }
    [MaxLength(10000)] public string? Description { get; set; }
    [MaxLength(30)] public required string Status { get; set; }
    public bool Published { get; set; }
    public bool Deleted { get; set; }
}

public sealed class EsgMetric
{
    public int Id { get; set; }
    [MaxLength(200)] public required string Name { get; set; }
    [MaxLength(1)] public required string Pillar { get; set; }
    [MaxLength(120)] public string? Target { get; set; }
    [MaxLength(120)] public string? Actual { get; set; }
    [MaxLength(120)] public string? ReportingPeriod { get; set; }
    [MaxLength(300)] public string? Source { get; set; }
    public bool Published { get; set; }
    public bool Deleted { get; set; }
}

public sealed class EsgDocument
{
    public int Id { get; set; }
    [MaxLength(200)] public required string Title { get; set; }
    public required byte[] Content { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
    public bool Published { get; set; }
    public bool Deleted { get; set; }
}

public sealed class LandPlot
{
    public int Id { get; set; }
    [MaxLength(200)] public required string Name { get; set; }
    [MaxLength(120)] public string? Area { get; set; }
    [MaxLength(500)] public string? Purpose { get; set; }
    [MaxLength(30)] public required string Status { get; set; }
    public bool Published { get; set; }
    public bool Deleted { get; set; }
}

public sealed class Post
{
    public int Id { get; set; }
    [MaxLength(200)] public required string Title { get; set; }
    [MaxLength(160)] public required string Slug { get; set; }
    [MaxLength(500)] public required string Summary { get; set; }
    [MaxLength(50000)] public required string Body { get; set; }
    [MaxLength(30)] public required string Category { get; set; }
    public bool Published { get; set; }
    public DateTimeOffset? PublishedAt { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }
    public bool Deleted { get; set; }
}

public sealed class ContactLead
{
    public int Id { get; set; }
    [MaxLength(120)] public required string Name { get; set; }
    [MaxLength(200)] public string? Company { get; set; }
    [MaxLength(254)] public required string Email { get; set; }
    [MaxLength(40)] public required string Phone { get; set; }
    [MaxLength(200)] public string? Industry { get; set; }
    [MaxLength(120)] public string? Area { get; set; }
    [MaxLength(120)] public string? ExpectedTime { get; set; }
    [MaxLength(4000)] public string? Message { get; set; }
    [MaxLength(30)] public string Status { get; set; } = "Mới";
    [MaxLength(450)] public string? AssignedToUserId { get; set; }
    public IdentityUser? AssignedTo { get; set; }
    [MaxLength(4000)] public string? Notes { get; set; }
    [ConcurrencyCheck] public Guid HandlingVersion { get; set; } = Guid.NewGuid();
    public DateTimeOffset ConsentAt { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
}

public sealed class AuditLog
{
    public long Id { get; set; }
    [MaxLength(450)] public required string ActorUserId { get; set; }
    [MaxLength(80)] public required string Action { get; set; }
    [MaxLength(80)] public required string EntityType { get; set; }
    public int? EntityId { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
}
