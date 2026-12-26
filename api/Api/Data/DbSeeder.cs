using Microsoft.EntityFrameworkCore;

namespace Shinec.Api.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(IServiceProvider services, CancellationToken ct = default)
    {
        var db = services.GetRequiredService<ShinecDbContext>();
        if (db.Database.IsSqlServer())
        {
            await db.Database.MigrateAsync(ct);
        }

        await SeedServicesAsync(db, ct);
        await SeedLandPlotsAsync(db, ct);
        await SeedEsgMetricsAsync(db, ct);
        await SeedPostsAsync(db, ct);

        await db.SaveChangesAsync(ct);
    }

    private static async Task SeedServicesAsync(ShinecDbContext db, CancellationToken ct)
    {
        var desired = new[]
        {
            new Service
            {
                Name = "Cho thuê đất công nghiệp đã có hạ tầng",
                Slug = "dat-cong-nghiep",
                Status = "Sẵn sàng cho thuê",
                Published = true,
                Summary = "Quỹ đất công nghiệp sạch (68% diện tích dự án), san nền hoàn chỉnh, kết nối trực tiếp điện lực, nước sạch, xử lý nước thải và PCCC.",
                Description = "Cụm công nghiệp số 2 Đak Đoa cung cấp quỹ đất công nghiệp linh hoạt từ 0,5 ha đến hơn 5 ha mỗi lô.\n\nHạ tầng kỹ thuật bàn giao đến chân hàng rào doanh nghiệp gồm: đường nội khu tải trọng lớn, lưới điện trung thế ổn định, cấp nước sạch, đấu nối hệ thống xử lý nước thải tập trung công suất 2.000 m³/ngày đêm, trụ cấp nước PCCC và hạ tầng cáp quang tốc độ cao."
            },
            new Service
            {
                Name = "Nhà xưởng xây sẵn & văn phòng cho thuê",
                Slug = "nha-xuong-van-phong",
                Status = "Theo quy hoạch",
                Published = true,
                Summary = "Nhà xưởng xây sẵn (RBF) đa dạng diện tích 1.500 - 5.000 m², tích hợp văn phòng điều hành và điện mặt trời áp mái.",
                Description = "Giải pháp nhà xưởng xây sẵn tiêu chuẩn công nghiệp xanh giúp nhà đầu tư rút ngắn thời gian triển khai và đi vào sản xuất nhanh chóng.\n\nMỗi module nhà xưởng đều được tích hợp không gian văn phòng làm việc hiện đại, hệ thống thông gió tự nhiên, chiếu sáng tiết kiệm năng lượng, PCCC tự động và sẵn sàng lắp đặt điện mặt trời áp mái."
            },
            new Service
            {
                Name = "Đất dịch vụ & trung tâm thương mại",
                Slug = "dat-dich-vu-thuong-mai",
                Status = "Theo quy hoạch",
                Published = true,
                Summary = "Phân khu đất dịch vụ, thương mại, showroom, lưu trú chuyên gia và tiện ích phục vụ cộng đồng doanh nghiệp.",
                Description = "Khu đất dịch vụ - thương mại được bố trí tại vị trí cửa ngõ thuận tiện, phục vụ nhu cầu giao thương, trưng bày sản phẩm, dịch vụ ăn uống, lưu trú cho chuyên gia và người lao động.\n\nThiết kế hài hòa với công viên cây xanh và hồ điều hòa cảnh quan, tạo nên môi trường làm việc tiện nghi và bền vững."
            },
            new Service
            {
                Name = "Cấp điện, nước & xử lý nước thải tuần hoàn",
                Slug = "dien-nuoc-xu-ly-nuoc-thai",
                Status = "Theo quy hoạch",
                Published = true,
                Summary = "Hệ thống điện lực ổn định kết hợp năng lượng tái tạo và nhà máy xử lý nước thải tập trung 2.000 m³/ngày đêm.",
                Description = "Hạ tầng năng lượng và môi trường được đầu tư đồng bộ theo tiêu chuẩn cụm công nghiệp sinh thái:\n\n- Điện lực: Trạm biến áp trung gian và lưới điện phân phối ngầm hóa an toàn, khuyến khích điện mặt trời áp mái.\n- Xử lý nước thải: Nhà máy xử lý tập trung công suất 2.000 m³/ngày đêm áp dụng công nghệ sinh học tiên tiến, hướng tới tuần hoàn tái sử dụng nước tưới cây xanh và rửa đường."
            },
            new Service
            {
                Name = "Hạ tầng PCCC, an ninh & mạng viễn thông",
                Slug = "ha-tang-pccc-vien-thong",
                Status = "Theo quy hoạch",
                Published = true,
                Summary = "Hệ thống phòng cháy chữa cháy áp lực cao, camera AI 24/7 và hạ tầng mạng cáp quang tốc độ cao toàn khu.",
                Description = "Đảm bảo an toàn vận hành và kết nối số thông suốt cho mọi doanh nghiệp:\n\n- PCCC: Trạm bơm chữa cháy chuyên dụng, mạng lưới trụ cứu hỏa bố trí theo quy chuẩn dọc các tuyến đường nội khu.\n- Hạ tầng mạng: Hệ thống cáp quang ngầm đa nhà mạng, vùng phủ sóng 5G và nền tảng IoT phục vụ quan trắc môi trường, quản lý năng lượng."
            },
            new Service
            {
                Name = "Logistics & kho bãi thông minh",
                Slug = "logistics",
                Status = "Theo quy hoạch",
                Published = true,
                Summary = "Trung tâm kho vận, bãi container kết nối trực tiếp Quốc lộ 19, sân bay Pleiku và cảng biển Quy Nhơn.",
                Description = "Phân khu Logistics hỗ trợ lưu trữ nguyên liệu nông - lâm sản, hàng hóa xuất khẩu với hệ thống kho tiêu chuẩn, khu vực bốc dỡ container và kết nối vận tải đa phương thức qua Quốc lộ 19."
            },
            new Service
            {
                Name = "Dịch vụ thương mại, tài chính & ngân hàng",
                Slug = "thuong-mai-ngan-hang",
                Status = "Theo quy hoạch",
                Published = true,
                Summary = "Kết nối đối tác tài chính, ngân hàng, bảo hiểm và dịch vụ thương mại ngay trong nội khu.",
                Description = "Hỗ trợ doanh nghiệp tiếp cận các gói tín dụng xanh, dịch vụ thanh toán, bảo hiểm tài sản và các tiện ích thương mại thiết yếu ngay tại trung tâm điều hành cụm công nghiệp."
            },
            new Service
            {
                Name = "Không gian làm việc chung & đào tạo thực nghiệm",
                Slug = "khong-gian-lam-viec-dao-tao",
                Status = "Theo quy hoạch",
                Published = true,
                Summary = "Văn phòng chia sẻ (coworking), phòng họp hiện đại và trung tâm đào tạo nghề kỹ thuật địa phương.",
                Description = "Không gian làm việc chung và trung tâm đào tạo là cầu nối giữa doanh nghiệp với lực lượng lao động tại Đak Đoa và tỉnh Gia Lai, hỗ trợ tuyển dụng và nâng cao tay nghề vận hành công nghệ sạch."
            },
            new Service
            {
                Name = "Hỗ trợ thủ tục pháp lý & đầu tư",
                Slug = "ho-tro-dau-tu",
                Status = "Đang vận hành",
                Published = true,
                Summary = "Đồng hành trọn gói từ khảo sát thực địa, giấy chứng nhận đăng ký đầu tư, ĐTM, PCCC đến giấy phép xây dựng.",
                Description = "Đội ngũ chuyên viên Shinec Gia Lai hỗ trợ nhà đầu tư theo cơ chế một cửa đồng hành: tư vấn ngành nghề phù hợp quy hoạch, kết nối cơ quan chức năng tỉnh Gia Lai và tối ưu thời gian hoàn thiện thủ tục pháp lý."
            }
        };

        var existingBySlug = await db.Services
            .Where(s => !s.Deleted)
            .ToDictionaryAsync(s => s.Slug, ct);

        foreach (var item in desired)
        {
            if (existingBySlug.TryGetValue(item.Slug, out var existing))
            {
                if (string.IsNullOrWhiteSpace(existing.Summary))
                    existing.Summary = item.Summary;
                if (string.IsNullOrWhiteSpace(existing.Description))
                    existing.Description = item.Description;
                existing.Published = true;
            }
            else
            {
                db.Services.Add(item);
            }
        }
    }

    private static async Task SeedLandPlotsAsync(ShinecDbContext db, CancellationToken ct)
    {
        var desired = new[]
        {
            new LandPlot
            {
                Name = "Phân khu Công nghiệp Xanh A1 (Đất công nghiệp)",
                Area = "12,5 ha (Lô từ 0,5 – 2,0 ha)",
                Purpose = "Đất công nghiệp sạch, chế biến nông – lâm sản công nghệ cao, đã quy hoạch đồng bộ đường, điện, nước & PCCC.",
                Status = "Sẵn sàng cho thuê",
                Published = true
            },
            new LandPlot
            {
                Name = "Phân khu Công nghiệp Phụ trợ A2 (Đất công nghiệp)",
                Area = "18,0 ha (Lô từ 1,0 – 3,5 ha)",
                Purpose = "Cơ khí chính xác, thiết bị nông nghiệp, hàng tiêu dùng và công nghiệp phụ trợ ít phát thải.",
                Status = "Theo quy hoạch",
                Published = true
            },
            new LandPlot
            {
                Name = "Khu Nhà xưởng xây sẵn (RBF) B1",
                Area = "4,2 ha (Module 1.500 – 5.000 m²)",
                Purpose = "Nhà xưởng xây sẵn tiêu chuẩn xanh, tích hợp điện mặt trời áp mái, hệ thống PCCC tự động và văn phòng điều hành.",
                Status = "Sẵn sàng cho thuê",
                Published = true
            },
            new LandPlot
            {
                Name = "Khu Đất Dịch vụ & Thương mại C1",
                Area = "3,8 ha",
                Purpose = "Đất dịch vụ, trung tâm thương mại, showroom, ngân hàng, nhà hàng và khu lưu trú chuyên gia.",
                Status = "Sẵn sàng cho thuê",
                Published = true
            },
            new LandPlot
            {
                Name = "Tòa nhà Văn phòng & Trung tâm Điều hành D1",
                Area = "1,6 ha (Sàn văn phòng 6.500 m²)",
                Purpose = "Văn phòng cho thuê, không gian làm việc chung (coworking), trung tâm R&D và đào tạo nhân lực.",
                Status = "Theo quy hoạch",
                Published = true
            },
            new LandPlot
            {
                Name = "Khu Logistics & Kho vận thông minh E1",
                Area = "5,5 ha",
                Purpose = "Kho ngoại quan, kho lạnh nông sản, bãi container kết nối trực tiếp Quốc lộ 19 và cảng Quy Nhơn.",
                Status = "Theo quy hoạch",
                Published = true
            },
            new LandPlot
            {
                Name = "Công viên Cây xanh & Sông hồ Điều hòa G1",
                Area = "9,75 ha (13% tổng diện tích)",
                Purpose = "Hệ thống cây xanh đa tầng, sông hồ điều hòa sinh thái, dải cây xanh cách ly và cảnh quan Tây Nguyên.",
                Status = "Theo quy hoạch",
                Published = true
            },
            new LandPlot
            {
                Name = "Khu Hạ tầng Kỹ thuật (Nước thải, Điện lực, PCCC, Mạng) T1",
                Area = "2,4 ha",
                Purpose = "Nhà máy xử lý nước thải tập trung 2.000 m³/ngày đêm, trạm biến áp, trạm bơm PCCC và trung tâm điều hành mạng IoT.",
                Status = "Theo quy hoạch",
                Published = true
            }
        };

        var existingNames = await db.LandPlots
            .Where(p => !p.Deleted)
            .Select(p => p.Name)
            .ToHashSetAsync(ct);

        foreach (var plot in desired)
        {
            if (!existingNames.Contains(plot.Name))
                db.LandPlots.Add(plot);
        }
    }

    private static async Task SeedEsgMetricsAsync(ShinecDbContext db, CancellationToken ct)
    {
        var desired = new[]
        {
            new EsgMetric
            {
                Name = "Tỷ lệ cây xanh & mặt nước (sông hồ điều hòa)",
                Pillar = "E",
                Target = "≥ 13% tổng diện tích (~9,75 ha)",
                Actual = "Theo quy hoạch 1/500",
                ReportingPeriod = "2026",
                Source = "Quy hoạch CCN số 2 Đak Đoa",
                Published = true
            },
            new EsgMetric
            {
                Name = "Xử lý nước thải tập trung & tuần hoàn tái sử dụng",
                Pillar = "E",
                Target = "2.000 m³/ngày đêm · Tái sử dụng ≥ 30%",
                Actual = "Thiết kế cơ sở",
                ReportingPeriod = "2026",
                Source = "Hồ sơ hạ tầng kỹ thuật",
                Published = true
            },
            new EsgMetric
            {
                Name = "Năng lượng sạch & điện mặt trời áp mái",
                Pillar = "E",
                Target = "Phủ ≥ 40% mái nhà xưởng xây sẵn",
                Actual = "Định hướng giai đoạn 1",
                ReportingPeriod = "2026",
                Source = "Chiến lược ESG Shinec Gia Lai",
                Published = true
            },
            new EsgMetric
            {
                Name = "Tạo việc làm & đào tạo nhân lực địa phương",
                Pillar = "S",
                Target = "2.500+ lao động tại Đak Đoa & Gia Lai",
                Actual = "Đang kết nối đào tạo",
                ReportingPeriod = "2026",
                Source = "Kế hoạch phát triển xã hội",
                Published = true
            },
            new EsgMetric
            {
                Name = "An toàn PCCC & sức khỏe nghề nghiệp",
                Pillar = "S",
                Target = "100% phân khu đạt chuẩn PCCC tự động",
                Actual = "Tích hợp từ bước thiết kế",
                ReportingPeriod = "2026",
                Source = "Quy chuẩn PCCC QCVN",
                Published = true
            },
            new EsgMetric
            {
                Name = "Quản trị vận hành thông minh & quan trắc IoT",
                Pillar = "G",
                Target = "100% trạm quan trắc nước thải & hạ tầng mạng số",
                Actual = "Đang thiết lập hệ thống",
                ReportingPeriod = "2026",
                Source = "Hệ thống quản trị Shinec",
                Published = true
            }
        };

        var existingNames = await db.EsgMetrics
            .Where(m => !m.Deleted)
            .Select(m => m.Name)
            .ToHashSetAsync(ct);

        foreach (var metric in desired)
        {
            if (!existingNames.Contains(metric.Name))
                db.EsgMetrics.Add(metric);
        }
    }

    private static async Task SeedPostsAsync(ShinecDbContext db, CancellationToken ct)
    {
        var now = DateTimeOffset.UtcNow;
        var desired = new[]
        {
            new Post
            {
                Title = "Cụm công nghiệp số 2 Đak Đoa: Định hình mô hình công nghiệp xanh, tuần hoàn tại Gia Lai",
                Slug = "cum-cong-nghiep-so-2-dak-doa-mo-hinh-cong-nghiep-xanh-tuan-hoan",
                Summary = "Với quy mô gần 75 ha và 13% diện tích dành cho cây xanh, sông hồ điều hòa, dự án hướng tới hệ sinh thái công nghiệp bền vững giữa cao nguyên.",
                Body = "Cụm công nghiệp số 2 Đak Đoa do Công ty Cổ phần Shinec Gia Lai đầu tư phát triển được quy hoạch theo triết lý công nghiệp sinh thái và kinh tế tuần hoàn.\n\nDự án dành tỷ lệ lớn không gian cho mảng xanh đa tầng, mặt nước điều hòa và các tuyến giao thông nội khu rộng rãi, kết hợp nhà máy xử lý nước thải tập trung công suất 2.000 m³/ngày đêm nhằm bảo vệ hệ sinh thái tự nhiên của vùng cao nguyên Gia Lai.",
                Category = "Dự án",
                Published = true,
                PublishedAt = now.AddDays(-2),
                UpdatedAt = now.AddDays(-2)
            },
            new Post
            {
                Title = "Hạ tầng kỹ thuật đồng bộ: Từ xử lý nước thải, PCCC đến điện lực và mạng viễn thông",
                Slug = "ha-tang-ky-thuat-dong-bo-nuoc-thai-pccc-dien-luc-vien-thong",
                Summary = "Hệ thống hạ tầng thiết yếu được đầu tư bài bản giúp doanh nghiệp an tâm sản xuất an toàn, ổn định và đạt chuẩn ESG.",
                Body = "Bên cạnh lợi thế kết nối giao thông qua Quốc lộ 19, sân bay Pleiku và cảng Quy Nhơn, Cụm công nghiệp số 2 Đak Đoa chú trọng đồng bộ toàn bộ hạ tầng kỹ thuật bên trong: trạm biến áp điện lực ổn định, hệ thống PCCC áp lực cao, nhà máy xử lý nước thải tuần hoàn và hạ tầng mạng cáp quang tốc độ cao.",
                Category = "ESG",
                Published = true,
                PublishedAt = now.AddDays(-5),
                UpdatedAt = now.AddDays(-5)
            },
            new Post
            {
                Title = "Đa dạng loại hình bất động sản: Đất công nghiệp, nhà xưởng xây sẵn, đất dịch vụ & văn phòng",
                Slug = "da-dang-loai-hinh-bat-dong-san-cong-nghiep-nha-xuong-dat-dich-vu-van-phong",
                Summary = "Đáp ứng linh hoạt nhu cầu từ thuê đất xây dựng nhà máy, nhà xưởng xây sẵn đến văn phòng và khu thương mại dịch vụ.",
                Body = "Nhằm tối ưu chi phí và thời gian cho nhà đầu tư trong và ngoài nước, Shinec Gia Lai phát triển đa dạng sản phẩm bất động sản công nghiệp: đất công nghiệp cho thuê đã có hạ tầng, nhà xưởng xây sẵn (RBF) tích hợp điện mặt trời, đất dịch vụ, văn phòng cho thuê và khu thương mại – logistics.",
                Category = "Hoạt động",
                Published = true,
                PublishedAt = now.AddDays(-9),
                UpdatedAt = now.AddDays(-9)
            },
            new Post
            {
                Title = "Shinec Gia Lai mở cổng tiếp nhận đăng ký khảo sát thực địa cho nhà đầu tư",
                Slug = "shinec-gia-lai-mo-cong-tiep-nhan-ho-so-khao-sat-nha-dau-tu",
                Summary = "Quý doanh nghiệp có thể đặt lịch khảo sát trực tiếp hoặc liên hệ hotline 0975 788 929 để nhận hồ sơ năng lực và tư vấn chi tiết.",
                Body = "Văn phòng Shinec Gia Lai tại 14 Trần Hưng Đạo, Phường Tây Sơn, TP. Pleiku, Gia Lai chính thức tiếp nhận đăng ký khảo sát thực địa và tư vấn thủ tục đầu tư cho các doanh nghiệp quan tâm tới Cụm công nghiệp số 2 Đak Đoa.\n\nLiên hệ trực tiếp qua số điện thoại 0975 788 929 / +84 97 795 23 68 hoặc email congtyshinecgialai@gmail.com.",
                Category = "Thông báo",
                Published = true,
                PublishedAt = now.AddDays(-14),
                UpdatedAt = now.AddDays(-14)
            }
        };

        var existingSlugs = await db.Posts
            .Where(p => !p.Deleted)
            .Select(p => p.Slug)
            .ToHashSetAsync(ct);

        foreach (var post in desired)
        {
            if (!existingSlugs.Contains(post.Slug))
                db.Posts.Add(post);
        }
    }
}
