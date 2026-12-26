using System.Globalization;
using System.Text;
using DocumentFormat.OpenXml;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Spreadsheet;

namespace Shinec.Api.Exports;

public sealed record LeadExportRow(
    int Id, string Name, string? Company, string Email, string Phone, string? Industry,
    string? Area, string? ExpectedTime, string? Message, string Status, string? AssignedToEmail,
    string? Notes, DateTimeOffset CreatedAt, DateTimeOffset ConsentAt);

public static class LeadExcelExporter
{
    private const int MaxRowsPerSheet = 1_048_576;
    private static readonly string[] Headers = [
        "Mã", "Họ tên", "Công ty", "Email", "Điện thoại", "Ngành nghề", "Diện tích cần thuê",
        "Thời gian dự kiến", "Nội dung", "Trạng thái", "Người phụ trách", "Ghi chú",
        "Ngày gửi (UTC)", "Thời điểm đồng ý (UTC)"
    ];

    public static async Task<byte[]> CreateAsync(IAsyncEnumerable<LeadExportRow> leads, CancellationToken cancellationToken)
    {
        using var output = new MemoryStream();
        using (var document = SpreadsheetDocument.Create(output, SpreadsheetDocumentType.Workbook))
        {
            var workbook = document.AddWorkbookPart();
            workbook.Workbook = new Workbook();
            var sheets = workbook.Workbook.AppendChild(new Sheets());
            OpenXmlWriter? writer = null;
            var rowCount = 0;
            uint sheetId = 0;

            void CloseSheet()
            {
                if (writer is null) return;
                writer.WriteEndElement();
                writer.WriteEndElement();
                writer.Dispose();
                writer = null;
            }

            void StartSheet()
            {
                var part = workbook.AddNewPart<WorksheetPart>();
                sheetId++;
                sheets.Append(new Sheet { Id = workbook.GetIdOfPart(part), SheetId = sheetId, Name = $"Leads {sheetId}" });
                writer = OpenXmlWriter.Create(part);
                writer.WriteStartElement(new Worksheet());
                writer.WriteStartElement(new SheetData());
                WriteRow(writer, Headers);
                rowCount = 1;
            }

            try
            {
                StartSheet();
                await foreach (var lead in leads.WithCancellation(cancellationToken))
                {
                    if (rowCount == MaxRowsPerSheet) { CloseSheet(); StartSheet(); }
                    WriteRow(writer!, [
                        lead.Id.ToString(CultureInfo.InvariantCulture), lead.Name, lead.Company, lead.Email, lead.Phone,
                        lead.Industry, lead.Area, lead.ExpectedTime, lead.Message, lead.Status,
                        lead.AssignedToEmail, lead.Notes, lead.CreatedAt.ToUniversalTime().ToString("O", CultureInfo.InvariantCulture),
                        lead.ConsentAt.ToUniversalTime().ToString("O", CultureInfo.InvariantCulture)
                    ]);
                    rowCount++;
                }
            }
            finally { CloseSheet(); }
            workbook.Workbook.Save();
        }
        return output.ToArray();
    }

    private static void WriteRow(OpenXmlWriter writer, IEnumerable<string?> values)
    {
        writer.WriteStartElement(new Row());
        foreach (var value in values)
        {
            writer.WriteElement(new Cell {
                DataType = CellValues.InlineString,
                InlineString = new InlineString(new Text(CleanXml(value)) { Space = SpaceProcessingModeValues.Preserve })
            });
        }
        writer.WriteEndElement();
    }

    private static string CleanXml(string? value)
    {
        if (string.IsNullOrEmpty(value)) return string.Empty;
        var result = new StringBuilder(value.Length);
        foreach (var rune in value.EnumerateRunes())
        {
            var code = rune.Value;
            if (code is 0x9 or 0xA or 0xD || code is >= 0x20 and <= 0xD7FF ||
                code is >= 0xE000 and <= 0xFFFD || code is >= 0x10000 and <= 0x10FFFF)
                result.Append(rune.ToString());
        }
        return result.ToString();
    }
}
