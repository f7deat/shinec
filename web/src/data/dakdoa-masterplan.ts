export const zones = [
  { id: "industry", name: "Đất công nghiệp", description: "Không gian dự kiến dành cho hoạt động sản xuất.", color: "#78b986", position: [-2.2, 0.3, -1.3] as [number, number, number], size: [3.3, 0.6, 2.5] as [number, number, number] },
  { id: "roads", name: "Giao thông nội khu", description: "Trục kết nối các khu chức năng trong cụm công nghiệp.", color: "#c5dcef", position: [0, 0.15, 0] as [number, number, number], size: [0.8, 0.3, 7] as [number, number, number] },
  { id: "water", name: "Xử lý nước thải", description: "Định hướng xử lý nước thải tập trung theo quy hoạch.", color: "#1482c4", position: [2.1, 0.35, 1.7] as [number, number, number], size: [2.5, 0.7, 1.8] as [number, number, number] },
  { id: "green", name: "Cây xanh đệm", description: "Không gian cảnh quan và vùng đệm sinh thái.", color: "#229a45", position: [2.1, 0.2, -1.6] as [number, number, number], size: [2.5, 0.4, 2.5] as [number, number, number] },
] as const;

export type ZoneId = (typeof zones)[number]["id"];

export const industries = ["Tất cả", "Nông - lâm sản & thực phẩm", "Cơ khí & thiết bị", "Hàng tiêu dùng", "Logistics", "Công nghiệp sạch"];
