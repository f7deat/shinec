using System.Net;
using System.Net.Http.Json;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json.Nodes;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Spreadsheet;
using DocumentFormat.OpenXml.Validation;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Shinec.Api.Data;

namespace Shinec.Api.Tests;

public sealed class ApiTests
{
    [Fact]
    public async Task LeadRequiresCsrfAndConsentAndIsPrivate()
    {
        await using var factory = new TestFactory();
        using var visitor = factory.CreateClient();
        var lead = new { name = "Test", email = "test@example.invalid", phone = "123", consent = true };
        Assert.Equal(HttpStatusCode.Unauthorized, (await visitor.GetAsync("/api/v1/leads")).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await visitor.PostAsJsonAsync("/api/v1/leads", lead)).StatusCode);

        await SetCsrf(visitor);
        var noConsent = new { name = "Test", email = "test@example.invalid", phone = "123", consent = false };
        Assert.Equal(HttpStatusCode.BadRequest, (await visitor.PostAsJsonAsync("/api/v1/leads", noConsent)).StatusCode);
        Assert.Equal(HttpStatusCode.Accepted, (await visitor.PostAsJsonAsync("/api/v1/leads", lead)).StatusCode);

        await factory.AddUser("sales@example.invalid", "Sales");
        await Login(visitor, "sales@example.invalid");
        var response = await visitor.GetFromJsonAsync<JsonObject>("/api/v1/leads");
        Assert.Equal(1, response!["total"]!.GetValue<int>());
        Assert.Equal("Test", response["items"]![0]!["name"]!.GetValue<string>());
    }

    [Fact]
    public async Task DraftIsPrivateUntilPublishedAndSalesCannotPublish()
    {
        await using var factory = new TestFactory();
        await factory.AddUser("editor@example.invalid", "Editor");
        await factory.AddUser("sales@example.invalid", "Sales");
        using var editor = factory.CreateClient();
        using var sales = factory.CreateClient();
        using var visitor = factory.CreateClient();
        await Login(editor, "editor@example.invalid");
        await Login(sales, "sales@example.invalid");

        var draft = new { title = "Example", slug = "example", summary = "Summary", body = "Body", category = "ESG", published = false };
        Assert.Equal(HttpStatusCode.Forbidden, (await sales.PostAsJsonAsync("/api/v1/posts", draft)).StatusCode);
        Assert.Equal(HttpStatusCode.Forbidden, (await editor.GetAsync("/api/v1/leads")).StatusCode);
        var created = await editor.PostAsJsonAsync("/api/v1/posts", draft);
        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        var id = (await created.Content.ReadFromJsonAsync<JsonObject>())!["id"]!.GetValue<int>();
        Assert.Equal(HttpStatusCode.NotFound, (await visitor.GetAsync("/api/v1/posts/example")).StatusCode);

        var published = new { title = "Example", slug = "example", summary = "Summary", body = "Body", category = "ESG", published = true };
        Assert.Equal(HttpStatusCode.NoContent, (await editor.PutAsJsonAsync($"/api/v1/posts/{id}", published)).StatusCode);
        Assert.Equal(HttpStatusCode.OK, (await visitor.GetAsync("/api/v1/posts/example")).StatusCode);
        Assert.Equal(HttpStatusCode.NoContent, (await editor.DeleteAsync($"/api/v1/posts/{id}")).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await visitor.GetAsync("/api/v1/posts/example")).StatusCode);
    }

    [Fact]
    public async Task ServicePublicationValidationAndDeletion()
    {
        await using var factory = new TestFactory();
        await factory.AddUser("editor@example.invalid", "Editor");
        await factory.AddUser("sales@example.invalid", "Sales");
        using var editor = factory.CreateClient();
        using var sales = factory.CreateClient();
        using var visitor = factory.CreateClient();
        await Login(editor, "editor@example.invalid");
        await Login(sales, "sales@example.invalid");

        var invalid = new { name = "Service", slug = "Bad Slug", status = "Theo quy hoạch", published = true };
        Assert.Equal(HttpStatusCode.BadRequest, (await editor.PostAsJsonAsync("/api/v1/services", invalid)).StatusCode);
        var draft = new { name = "Service", slug = "example-service", status = "Theo quy hoạch", published = false };
        Assert.Equal(HttpStatusCode.Forbidden, (await sales.PostAsJsonAsync("/api/v1/services", draft)).StatusCode);
        var created = await editor.PostAsJsonAsync("/api/v1/services", draft);
        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        var id = (await created.Content.ReadFromJsonAsync<JsonObject>())!["id"]!.GetValue<int>();
        Assert.Equal(HttpStatusCode.NotFound, (await visitor.GetAsync("/api/v1/services/example-service")).StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, (await editor.PostAsJsonAsync("/api/v1/services", draft)).StatusCode);

        var published = new { name = "Service", slug = "example-service", summary = "Details", status = "Theo quy hoạch", published = true };
        Assert.Equal(HttpStatusCode.NoContent, (await editor.PutAsJsonAsync($"/api/v1/services/{id}", published)).StatusCode);
        var detail = await visitor.GetFromJsonAsync<JsonObject>("/api/v1/services/example-service");
        Assert.Equal("Details", detail!["summary"]!.GetValue<string>());
        Assert.Equal(HttpStatusCode.NoContent, (await editor.DeleteAsync($"/api/v1/services/{id}")).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await visitor.GetAsync("/api/v1/services/example-service")).StatusCode);
    }

    [Fact]
    public async Task EsgMetricsRequireEditorAndOnlyExposePublishedValues()
    {
        await using var factory = new TestFactory();
        await factory.AddUser("editor@example.invalid", "Editor");
        await factory.AddUser("sales@example.invalid", "Sales");
        using var editor = factory.CreateClient();
        using var sales = factory.CreateClient();
        using var visitor = factory.CreateClient();
        await Login(editor, "editor@example.invalid");
        await Login(sales, "sales@example.invalid");

        var invalid = new { name = "Metric", pillar = "X", published = true };
        Assert.Equal(HttpStatusCode.BadRequest, (await editor.PostAsJsonAsync("/api/v1/esg-metrics", invalid)).StatusCode);
        var draft = new { name = "Metric", pillar = "E", target = "Target", published = false };
        Assert.Equal(HttpStatusCode.Forbidden, (await sales.PostAsJsonAsync("/api/v1/esg-metrics", draft)).StatusCode);
        var created = await editor.PostAsJsonAsync("/api/v1/esg-metrics", draft);
        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        var id = (await created.Content.ReadFromJsonAsync<JsonObject>())!["id"]!.GetValue<int>();
        var list = await visitor.GetFromJsonAsync<JsonObject>("/api/v1/esg-metrics");
        Assert.Equal(0, list!["total"]!.GetValue<int>());

        var published = new { name = "Metric", pillar = "E", target = "Target", actual = (string?)null, reportingPeriod = "2026", source = "Report", published = true };
        Assert.Equal(HttpStatusCode.NoContent, (await editor.PutAsJsonAsync($"/api/v1/esg-metrics/{id}", published)).StatusCode);
        list = await visitor.GetFromJsonAsync<JsonObject>("/api/v1/esg-metrics");
        Assert.Equal(1, list!["total"]!.GetValue<int>());
        Assert.Null(list["items"]![0]!["actual"]);
        Assert.Equal("Report", list["items"]![0]!["source"]!.GetValue<string>());
        Assert.Equal(HttpStatusCode.NoContent, (await editor.DeleteAsync($"/api/v1/esg-metrics/{id}")).StatusCode);
        list = await visitor.GetFromJsonAsync<JsonObject>("/api/v1/esg-metrics");
        Assert.Equal(0, list!["total"]!.GetValue<int>());
    }

    [Fact]
    public async Task EsgPdfMustBeValidAndPublishedBeforeDownload()
    {
        await using var factory = new TestFactory();
        await factory.AddUser("editor@example.invalid", "Editor");
        await factory.AddUser("sales@example.invalid", "Sales");
        using var editor = factory.CreateClient();
        using var sales = factory.CreateClient();
        using var visitor = factory.CreateClient();
        await Login(editor, "editor@example.invalid");
        await Login(sales, "sales@example.invalid");

        static MultipartFormDataContent Upload(byte[] bytes, string name, string mime)
        {
            var form = new MultipartFormDataContent();
            form.Add(new StringContent("Report"), "title");
            form.Add(new StringContent("false"), "published");
            var file = new ByteArrayContent(bytes);
            file.Headers.ContentType = new MediaTypeHeaderValue(mime);
            form.Add(file, "file", name);
            return form;
        }

        var pdf = Encoding.ASCII.GetBytes("%PDF-1.4\n%%EOF\n");
        using (var form = Upload(pdf, "report.pdf", "application/pdf"))
            Assert.Equal(HttpStatusCode.Forbidden, (await sales.PostAsync("/api/v1/esg-documents", form)).StatusCode);
        editor.DefaultRequestHeaders.Remove("X-CSRF-TOKEN");
        using (var form = Upload(pdf, "report.pdf", "application/pdf"))
            Assert.Equal(HttpStatusCode.BadRequest, (await editor.PostAsync("/api/v1/esg-documents", form)).StatusCode);
        await SetCsrf(editor);
        using (var form = Upload(Encoding.ASCII.GetBytes("not a PDF"), "report.pdf", "application/pdf"))
            Assert.Equal(HttpStatusCode.BadRequest, (await editor.PostAsync("/api/v1/esg-documents", form)).StatusCode);
        using (var form = Upload(Encoding.ASCII.GetBytes("%PDF-1.4"), "report.pdf", "application/pdf"))
            Assert.Equal(HttpStatusCode.BadRequest, (await editor.PostAsync("/api/v1/esg-documents", form)).StatusCode);
        using (var form = Upload(pdf, "report.txt", "application/pdf"))
            Assert.Equal(HttpStatusCode.BadRequest, (await editor.PostAsync("/api/v1/esg-documents", form)).StatusCode);
        using (var form = Upload(new byte[5 * 1024 * 1024 + 1], "report.pdf", "application/pdf"))
            Assert.Equal(HttpStatusCode.BadRequest, (await editor.PostAsync("/api/v1/esg-documents", form)).StatusCode);

        HttpResponseMessage created;
        using (var form = Upload(pdf, "report.pdf", "application/pdf"))
            created = await editor.PostAsync("/api/v1/esg-documents", form);
        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        var id = (await created.Content.ReadFromJsonAsync<JsonObject>())!["id"]!.GetValue<int>();
        Assert.Equal(HttpStatusCode.NotFound, (await visitor.GetAsync($"/api/v1/esg-documents/{id}/download")).StatusCode);
        Assert.Equal(HttpStatusCode.NoContent, (await editor.PutAsJsonAsync($"/api/v1/esg-documents/{id}", new { title = "Report", published = true })).StatusCode);
        var download = await visitor.GetAsync($"/api/v1/esg-documents/{id}/download");
        Assert.Equal(HttpStatusCode.OK, download.StatusCode);
        Assert.Equal("attachment", download.Content.Headers.ContentDisposition?.DispositionType);
        Assert.Equal(pdf, await download.Content.ReadAsByteArrayAsync());
        Assert.Equal(HttpStatusCode.NoContent, (await editor.DeleteAsync($"/api/v1/esg-documents/{id}")).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await visitor.GetAsync($"/api/v1/esg-documents/{id}/download")).StatusCode);
    }

    [Fact]
    public async Task LandPlotsExposeOnlyApprovedPublishedData()
    {
        await using var factory = new TestFactory();
        await factory.AddUser("editor@example.invalid", "Editor");
        await factory.AddUser("sales@example.invalid", "Sales");
        using var editor = factory.CreateClient();
        using var sales = factory.CreateClient();
        using var visitor = factory.CreateClient();
        await Login(editor, "editor@example.invalid");
        await Login(sales, "sales@example.invalid");

        var invalid = new { name = "Test plot", status = "Invalid", published = true };
        Assert.Equal(HttpStatusCode.BadRequest, (await editor.PostAsJsonAsync("/api/v1/land-plots", invalid)).StatusCode);
        var draft = new { name = "Test plot", status = "Theo quy hoạch", published = false };
        Assert.Equal(HttpStatusCode.Forbidden, (await sales.PostAsJsonAsync("/api/v1/land-plots", draft)).StatusCode);
        var created = await editor.PostAsJsonAsync("/api/v1/land-plots", draft);
        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        var id = (await created.Content.ReadFromJsonAsync<JsonObject>())!["id"]!.GetValue<int>();
        var list = await visitor.GetFromJsonAsync<JsonObject>("/api/v1/land-plots");
        Assert.Equal(0, list!["total"]!.GetValue<int>());

        var published = new { name = "Test plot", area = "1 ha", purpose = "Test purpose", status = "Theo quy hoạch", published = true };
        Assert.Equal(HttpStatusCode.NoContent, (await editor.PutAsJsonAsync($"/api/v1/land-plots/{id}", published)).StatusCode);
        list = await visitor.GetFromJsonAsync<JsonObject>("/api/v1/land-plots");
        Assert.Equal("1 ha", list!["items"]![0]!["area"]!.GetValue<string>());
        Assert.Equal("Test purpose", list["items"]![0]!["purpose"]!.GetValue<string>());
        Assert.Equal(HttpStatusCode.NoContent, (await editor.DeleteAsync($"/api/v1/land-plots/{id}")).StatusCode);
        list = await visitor.GetFromJsonAsync<JsonObject>("/api/v1/land-plots");
        Assert.Equal(0, list!["total"]!.GetValue<int>());
    }

    [Fact]
    public async Task LeadHandlingEnforcesRolesValidationAndConcurrency()
    {
        await using var factory = new TestFactory();
        await factory.AddUser("admin@example.invalid", "Admin");
        await factory.AddUser("sales@example.invalid", "Sales");
        await factory.AddUser("editor@example.invalid", "Editor");
        using var visitor = factory.CreateClient();
        using var sales = factory.CreateClient();
        using var editor = factory.CreateClient();
        using var admin = factory.CreateClient();
        await SetCsrf(visitor);
        Assert.Equal(HttpStatusCode.Accepted, (await visitor.PostAsJsonAsync("/api/v1/leads",
            new { name = "Test", email = "test@example.invalid", phone = "123", consent = true })).StatusCode);
        await Login(sales, "sales@example.invalid");
        await Login(editor, "editor@example.invalid");
        await Login(admin, "admin@example.invalid");
        var lead = (await sales.GetFromJsonAsync<JsonObject>("/api/v1/leads"))!["items"]![0]!;
        var id = lead["id"]!.GetValue<int>();
        var version = lead["handlingVersion"]!.GetValue<Guid>();
        var path = $"/api/v1/leads/{id}/handling";
        var handling = new { assignedToEmail = "sales@example.invalid", notes = "Follow up", handlingVersion = version };
        Assert.Equal(HttpStatusCode.Unauthorized, (await visitor.PatchAsJsonAsync(path, handling)).StatusCode);
        Assert.Equal(HttpStatusCode.Forbidden, (await editor.PatchAsJsonAsync(path, handling)).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await sales.PatchAsJsonAsync(path,
            new { assignedToEmail = "editor@example.invalid", handlingVersion = version })).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await sales.PatchAsJsonAsync(path,
            new { assignedToEmail = "missing@example.invalid", handlingVersion = version })).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await sales.PatchAsJsonAsync(path,
            new { notes = new string('x', 4001), handlingVersion = version })).StatusCode);
        Assert.Equal(HttpStatusCode.NoContent, (await sales.PatchAsJsonAsync(path, handling)).StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PatchAsJsonAsync(path, handling)).StatusCode);
        lead = (await sales.GetFromJsonAsync<JsonObject>("/api/v1/leads"))!["items"]![0]!;
        Assert.Equal("sales@example.invalid", lead["assignedToEmail"]!.GetValue<string>());
        Assert.Equal("Follow up", lead["notes"]!.GetValue<string>());
        var currentVersion = lead["handlingVersion"]!.GetValue<Guid>();
        Assert.Equal(HttpStatusCode.NoContent, (await admin.PatchAsJsonAsync($"/api/v1/leads/{id}/status", new { status = "Đang xử lý" })).StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PatchAsJsonAsync(path,
            new { assignedToEmail = (string?)null, notes = "", handlingVersion = currentVersion })).StatusCode);
        lead = (await sales.GetFromJsonAsync<JsonObject>("/api/v1/leads"))!["items"]![0]!;
        Assert.Equal(HttpStatusCode.NoContent, (await admin.PatchAsJsonAsync(path,
            new { assignedToEmail = (string?)null, notes = "", handlingVersion = lead["handlingVersion"]!.GetValue<Guid>() })).StatusCode);
        lead = (await sales.GetFromJsonAsync<JsonObject>("/api/v1/leads"))!["items"]![0]!;
        Assert.Null(lead["assignedToEmail"]);
        Assert.Null(lead["notes"]);
        Assert.Equal(HttpStatusCode.Forbidden, (await sales.GetAsync("/api/v1/audit-logs")).StatusCode);
        var audit = await admin.GetFromJsonAsync<JsonObject>("/api/v1/audit-logs");
        Assert.Equal(3, audit!["total"]!.GetValue<int>());
        Assert.Contains(audit["items"]!.AsArray(), item => item!["action"]!.GetValue<string>() == "lead.status.updated");
    }

    [Fact]
    public async Task LeadExportIsProtectedAuditedAndWritesUntrustedValuesAsText()
    {
        await using var factory = new TestFactory();
        await factory.AddUser("admin@example.invalid", "Admin");
        await factory.AddUser("sales@example.invalid", "Sales");
        await factory.AddUser("editor@example.invalid", "Editor");
        using var visitor = factory.CreateClient();
        using var sales = factory.CreateClient();
        using var editor = factory.CreateClient();
        using var admin = factory.CreateClient();
        await SetCsrf(visitor);
        Assert.Equal(HttpStatusCode.Accepted, (await visitor.PostAsJsonAsync("/api/v1/leads",
            new { name = "=1+1", email = "test@example.invalid", phone = "123", message = "A\u0001B", consent = true })).StatusCode);
        await Login(sales, "sales@example.invalid");
        await Login(editor, "editor@example.invalid");
        await Login(admin, "admin@example.invalid");
        Assert.Equal(HttpStatusCode.Unauthorized, (await visitor.PostAsync("/api/v1/leads/export", null)).StatusCode);
        Assert.Equal(HttpStatusCode.Forbidden, (await editor.PostAsync("/api/v1/leads/export", null)).StatusCode);
        sales.DefaultRequestHeaders.Remove("X-CSRF-TOKEN");
        Assert.Equal(HttpStatusCode.BadRequest, (await sales.PostAsync("/api/v1/leads/export", null)).StatusCode);
        await SetCsrf(sales);
        var response = await sales.PostAsync("/api/v1/leads/export", null);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", response.Content.Headers.ContentType!.MediaType);
        using var stream = new MemoryStream(await response.Content.ReadAsByteArrayAsync());
        using var document = SpreadsheetDocument.Open(stream, false);
        Assert.Empty(new OpenXmlValidator().Validate(document));
        var rows = document.WorkbookPart!.WorksheetParts.Single().Worksheet!.Descendants<Row>().ToArray();
        Assert.Equal(2, rows.Length);
        var cells = rows[1].Elements<Cell>().ToArray();
        Assert.All(cells, cell => { Assert.Equal(CellValues.InlineString, cell.DataType!.Value); Assert.Null(cell.CellFormula); });
        Assert.Equal("=1+1", cells[1].InnerText);
        Assert.Equal("AB", cells[8].InnerText);
        var audit = await admin.GetFromJsonAsync<JsonObject>("/api/v1/audit-logs");
        Assert.Equal("lead.exported", audit!["items"]![0]!["action"]!.GetValue<string>());
        Assert.Equal(HttpStatusCode.OK, (await admin.PostAsync("/api/v1/leads/export", null)).StatusCode);
    }

    [Fact]
    public async Task DbSeederIsIdempotentAndPublishesExpectedContent()
    {
        await using var factory = new TestFactory();
        using var scope = factory.Services.CreateScope();
        await DbSeeder.SeedAsync(scope.ServiceProvider);
        await DbSeeder.SeedAsync(scope.ServiceProvider);

        using var visitor = factory.CreateClient();
        var services = await visitor.GetFromJsonAsync<JsonObject>("/api/v1/services");
        var plots = await visitor.GetFromJsonAsync<JsonObject>("/api/v1/land-plots");
        var metrics = await visitor.GetFromJsonAsync<JsonObject>("/api/v1/esg-metrics");
        var posts = await visitor.GetFromJsonAsync<JsonObject>("/api/v1/posts");

        Assert.Equal(9, services!["total"]!.GetValue<int>());
        Assert.Equal(8, plots!["total"]!.GetValue<int>());
        Assert.Equal(6, metrics!["total"]!.GetValue<int>());
        Assert.Equal(4, posts!["total"]!.GetValue<int>());
    }

    private static async Task SetCsrf(HttpClient client)
    {
        var response = await client.GetFromJsonAsync<JsonObject>("/api/v1/auth/csrf");
        client.DefaultRequestHeaders.Remove("X-CSRF-TOKEN");
        client.DefaultRequestHeaders.Add("X-CSRF-TOKEN", response!["token"]!.GetValue<string>());
    }

    private static async Task Login(HttpClient client, string email)
    {
        await SetCsrf(client);
        var response = await client.PostAsJsonAsync("/api/v1/auth/login", new { email, password = "Test-Password-123!" });
        Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);
        await SetCsrf(client);
    }

    private sealed class TestFactory : WebApplicationFactory<Program>
    {
        private readonly string databaseName = Guid.NewGuid().ToString();

        protected override void ConfigureWebHost(IWebHostBuilder builder)
        {
            builder.UseEnvironment("Development");
            builder.ConfigureServices(services =>
            {
                services.RemoveAll<DbContextOptions<ShinecDbContext>>();
                services.RemoveAll<IDbContextOptionsConfiguration<ShinecDbContext>>();
                services.AddDbContext<ShinecDbContext>(options => options.UseInMemoryDatabase(databaseName));
            });
        }

        public async Task AddUser(string email, string role)
        {
            using var scope = Services.CreateScope();
            var roles = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();
            var users = scope.ServiceProvider.GetRequiredService<UserManager<IdentityUser>>();
            if (!await roles.RoleExistsAsync(role)) Assert.True((await roles.CreateAsync(new IdentityRole(role))).Succeeded);
            var user = new IdentityUser { UserName = email, Email = email };
            Assert.True((await users.CreateAsync(user, "Test-Password-123!")).Succeeded);
            Assert.True((await users.AddToRoleAsync(user, role)).Succeeded);
        }
    }
}
