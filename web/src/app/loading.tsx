export default function Loading() {
  return (
    <div className="route-loading" role="status" aria-label="Đang tải nội dung">
      <div className="route-loading-spinner" aria-hidden="true" />
      <span>Đang tải dữ liệu...</span>
    </div>
  );
}
