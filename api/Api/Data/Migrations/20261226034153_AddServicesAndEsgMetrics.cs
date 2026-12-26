using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Shinec.Api.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddServicesAndEsgMetrics : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "EsgMetrics",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Pillar = table.Column<string>(type: "nvarchar(1)", maxLength: 1, nullable: false),
                    Target = table.Column<string>(type: "nvarchar(120)", maxLength: 120, nullable: true),
                    Actual = table.Column<string>(type: "nvarchar(120)", maxLength: 120, nullable: true),
                    ReportingPeriod = table.Column<string>(type: "nvarchar(120)", maxLength: 120, nullable: true),
                    Source = table.Column<string>(type: "nvarchar(300)", maxLength: 300, nullable: true),
                    Published = table.Column<bool>(type: "bit", nullable: false),
                    Deleted = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EsgMetrics", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Services",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Slug = table.Column<string>(type: "nvarchar(160)", maxLength: 160, nullable: false),
                    Summary = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Description = table.Column<string>(type: "nvarchar(max)", maxLength: 10000, nullable: true),
                    Status = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: false),
                    Published = table.Column<bool>(type: "bit", nullable: false),
                    Deleted = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Services", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Services",
                columns: new[] { "Id", "Deleted", "Description", "Name", "Published", "Slug", "Status", "Summary" },
                values: new object[,]
                {
                    { 1, false, null, "Cho thuê đất công nghiệp đã có hạ tầng", true, "dat-cong-nghiep", "Theo quy hoạch", null },
                    { 2, false, null, "Nhà xưởng, văn phòng cho thuê", true, "nha-xuong-van-phong", "Theo quy hoạch", null },
                    { 3, false, null, "Cấp điện, nước và xử lý nước thải", true, "dien-nuoc-xu-ly-nuoc-thai", "Theo quy hoạch", null },
                    { 4, false, null, "Logistics", true, "logistics", "Theo quy hoạch", null },
                    { 5, false, null, "Dịch vụ thương mại, ngân hàng", true, "thuong-mai-ngan-hang", "Theo quy hoạch", null },
                    { 6, false, null, "Không gian làm việc chung, đào tạo thực nghiệm", true, "khong-gian-lam-viec-dao-tao", "Theo quy hoạch", null },
                    { 7, false, null, "Hỗ trợ thủ tục đầu tư", true, "ho-tro-dau-tu", "Theo quy hoạch", null }
                });

            migrationBuilder.CreateIndex(
                name: "IX_Services_Slug",
                table: "Services",
                column: "Slug",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "EsgMetrics");

            migrationBuilder.DropTable(
                name: "Services");
        }
    }
}
