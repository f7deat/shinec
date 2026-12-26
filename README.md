# Shinec Gia Lai

Website Cụm công nghiệp số 2 Đak Đoa. Đây là phiên bản đang phát triển,
**chưa sẵn sàng triển khai công khai**; xem các giới hạn bên dưới.

## Yêu cầu

- .NET SDK 10 trở lên, Node.js và npm.
- SQL Server 2025 hoặc SQL Server LocalDB. Cấu hình phát triển mặc định dùng
  `(localdb)\MSSQLLocalDB`, cơ sở dữ liệu `ShinecGiaLai`.
- Công cụ `dotnet-ef` tương thích EF Core 10.

Để dùng SQL Server khác, đặt biến môi trường `ConnectionStrings__Shinec`
cho cả lệnh migration, tạo tài khoản và chạy API. Không lưu mật khẩu cơ sở
dữ liệu trong mã nguồn. Trong môi trường production bắt buộc cấu hình chuỗi
kết nối này.

## Khởi tạo và chạy local

Trong PowerShell, tại thư mục gốc:

```powershell
$env:ASPNETCORE_ENVIRONMENT = 'Development'
dotnet ef database update --project api\Api\Shinec.Api.csproj
```

Tạo tài khoản quản trị đầu tiên bằng email và mật khẩu riêng (tối thiểu 12 ký
tự, có chữ hoa, chữ thường, số và ký tự đặc biệt):

```powershell
$env:SHINEC_ADMIN_EMAIL = Read-Host 'Email admin'
$password = Read-Host 'Mật khẩu admin' -AsSecureString
$env:SHINEC_ADMIN_PASSWORD = [System.Net.NetworkCredential]::new('', $password).Password
try {
    dotnet run --project api\Api\Shinec.Api.csproj -- --create-admin
} finally {
    Remove-Item Env:\SHINEC_ADMIN_EMAIL, Env:\SHINEC_ADMIN_PASSWORD -ErrorAction SilentlyContinue
    $password.Dispose()
}
```

Lệnh tạo tài khoản cũng tạo các vai trò `Admin`, `Editor`, `Sales` nếu chưa có.
Chạy API và frontend trong hai cửa sổ:

```powershell
dotnet run --project api\Api\Shinec.Api.csproj --launch-profile http
```

```powershell
npm ci --prefix web
npm run dev --prefix web
```

Truy cập `http://localhost:3000`; trang quản trị tại
`http://localhost:3000/admin`. API mặc định chạy tại `http://localhost:5015`.
Không dùng tài khoản hoặc dữ liệu thử nghiệm cho hệ thống thật.

## Cấu trúc và vận hành

- `web`: Next.js; các yêu cầu `/api/v1` được chuyển tiếp cùng nguồn tới API.
- `api/Api`: ASP.NET Core Identity, EF Core và các migration SQL Server.
- Tài khoản và vai trò dùng các bảng Identity; `ContactLeads` lưu yêu cầu và
  thời điểm đồng ý; `Posts`, `Services`, `EsgMetrics`, `EsgDocuments` và `LandPlots` lưu nội
  dung, trạng thái xuất bản và xóa mềm. Bảy dịch vụ được khởi tạo ở trạng thái
  “Theo quy hoạch”; hãy cập nhật theo dữ liệu được phê duyệt.
- API chính: `/api/v1/auth/*`, `/api/v1/leads`, `/api/v1/posts`,
  `/api/v1/services`, `/api/v1/esg-metrics`, `/api/v1/esg-documents` và `/api/v1/land-plots`.
  Truy cập lead cần vai trò Admin hoặc Sales; quản lý nội dung cần Admin hoặc Editor.
- Admin/Sales có thể phân công lead cho tài khoản Admin/Sales bằng email,
  ghi chú và xuất toàn bộ lead ra Excel. Khi dữ liệu đã thay đổi, cần làm mới
  và kiểm tra lại trước khi lưu. Tệp xuất chứa dữ liệu cá nhân và được tạo
  trong bộ nhớ máy chủ; cần kiểm soát quyền truy cập, nơi lưu và dung lượng.
- Nhật ký `/api/v1/audit-logs` chỉ dành cho Admin và hiện chỉ ghi việc thay đổi
  trạng thái, phân công/ghi chú và xuất lead; không ghi nội dung ghi chú hay dữ
  liệu cá nhân của khách hàng. Chưa phải nhật ký đầy đủ cho toàn hệ thống.
- Các thay đổi dùng cookie phiên và token chống CSRF. Môi trường production
  yêu cầu HTTPS cho cookie. API và frontend phải được triển khai sau cùng một
  origin, với cấu hình proxy và Data Protection phù hợp.
- Khi API không ở `http://localhost:5015`, đặt `API_INTERNAL_URL` trên máy
  chạy Next.js **trước cả khi build và khi chạy**, vì rewrite được xác định
  lúc build. Biến này là địa chỉ nội bộ phía máy chủ, không phải URL trình duyệt.
- Tin tức được tải không dùng cache để nội dung xuất bản hiển thị ngay. Bài
  viết hiện chỉ hỗ trợ văn bản thuần; không nhập HTML.
- Tài liệu ESG là PDF tối đa 5 MiB, được lưu trong SQL Server và tải xuống dưới
  dạng tệp đính kèm. Chỉ tài liệu được xuất bản mới công khai; việc xóa là xóa
  mềm nên dữ liệu vẫn nằm trong cơ sở dữ liệu và bản sao lưu.
- Phân khu được chọn từ danh sách công bố; hình học và bản vẽ mặt bằng thực tế
  chưa có và không được suy đoán từ danh sách. Mô hình 3D trên trang chủ chỉ
  minh họa các loại chức năng, không đại diện cho vị trí hoặc diện tích thực tế.
- 3D sử dụng `three` và `@react-three/fiber`, được tải khi người dùng mở mô hình;
  thiết bị không hỗ trợ WebGL hoặc bật giảm chuyển động dùng danh sách phân khu.
  Hồ sơ năng lực, khoảng cách kết nối và các chỉ số chưa công bố cần được xác
  minh trước khi cung cấp; nút hồ sơ hiện dẫn tới biểu mẫu tư vấn.

### Kiểm thử giao diện và hiệu năng

Chạy frontend và API như hướng dẫn trên, kiểm tra trang chủ ở desktop và mobile,
thử mở/xoay/zoom mô hình, chọn phân khu bằng bàn phím, cuộn ngang hạ tầng,
mở hộp thoại khảo sát và gửi biểu mẫu. Kiểm tra thêm với tùy chọn hệ điều hành
giảm chuyển động và khi WebGL không khả dụng. Trong Chrome DevTools, dùng
Lighthouse (mobile và desktop) và Performance để đo LCP, CLS, thời gian xử lý
cuộn và khung hình; so sánh trước/sau khi mở 3D, bật CPU throttling để kiểm tra
thiết bị yếu. Kiểm thử với API hoạt động và ngắt API để kiểm tra trạng thái lỗi.

Kiểm tra build:

```powershell
dotnet build api\Api\Shinec.Api.csproj
dotnet test api\Api.Tests\Shinec.Api.Tests.csproj
npm run build --prefix web
npm run lint --prefix web
```

## Giới hạn hiện tại

Chưa hoàn thành toàn bộ tài liệu yêu cầu: WYSIWYG, hẹn giờ, đa ngữ, media ảnh,
quản trị cấu hình, tài khoản và bản vẽ mặt bằng tương tác,
nhật ký toàn hệ thống, email, SEO đầy đủ, bộ kiểm thử Playwright và kiểm thử hiệu năng
đều chưa có. Không có số hotline, bản đồ quy hoạch hay dữ liệu đối tác chính
thức. Ảnh và sơ đồ kết nối hiện chỉ mang tính minh họa, không phải hình ảnh
hay bản đồ thực tế của dự án.

Trước khi đưa vào sử dụng cần hoàn thiện các chức năng còn thiếu, chính sách
xử lý dữ liệu cá nhân, bảo mật triển khai, sao lưu/khôi phục SQL Server, cấu
hình proxy tin cậy để giới hạn tốc độ theo địa chỉ khách thật, quét mã độc và
kiểm duyệt tài liệu tải lên, và kiểm thử đầy đủ. Kiểm tra PDF hiện chỉ giới
hạn dung lượng, phần mở rộng, MIME và chữ ký đầu/cuối; không xác nhận tệp an
toàn. Rate limit hiện tại dùng địa chỉ kết nối tới API; khi qua proxy, nhiều
khách có thể cùng bị tính vào một giới hạn.
