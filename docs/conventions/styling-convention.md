# Ant Design · Token, responsive và khả năng tiếp cận

Chuẩn nghiệp vụ NFR-02, AC-N02 nằm trong [SRS backend](https://github.com/CSE702025-N04-Nhom15/DocMind-Backend/tree/main/docs/requirements). Khi hai repo cùng cấp, tra `../backend/docs/requirements/` từ gốc frontend.

## Token và phạm vi CSS

- Giữ ConfigProvider ở `src/main.tsx` làm nơi cấu hình token dùng chung. Hiện colorPrimary là `#126455` và borderRadius là 10. Ưu tiên token ngữ nghĩa cho màu, khoảng cách, chữ, bo góc và trạng thái. Không sao chép giá trị màu vào từng feature.
- CSS nền trong `src/styles/main.css`. Đặt style riêng cạnh component, giới hạn bằng class có nghĩa như `.document-viewer__source`. Không thêm selector toàn cục cho header, section hoặc mọi class nội bộ Ant Design để sửa một màn hình. Không ép !important khi có token hoặc prop phù hợp.
- Ưu tiên Flexbox, Grid, wrap, max-width và min-width phù hợp. Chuỗi dài phải xuống dòng hoặc có cách xem đầy đủ. Vùng cuộn bảng không được che thao tác chính. Giữ thứ tự DOM hợp lý khi đổi bố cục.

```tsx
// Sai khi lặp màu thương hiệu cục bộ
<Button style={{ background: '#126455' }}>Tải lên</Button>

// Đúng khi dùng theme chung
<Button type="primary">Tải lên</Button>
```

## Phạm vi theo chiều rộng viewport CSS

| Chức năng | < 768 px | 768 đến < 1024 px | ≥ 1024 px |
| --- | --- | --- | --- |
| Đăng ký, đăng nhập | Có | Có | Có |
| Dashboard USER | Có | Có | Có |
| Upload | Có | Có | Có |
| Quản lý tài liệu | Có | Có | Có |
| Xem tài liệu | Có | Có | Có |
| Hỏi đáp | Có | Có | Có |
| Tạo hoặc tạo lại tóm tắt | Không | Có | Có |
| Phân tích hoặc phân tích lại | Không | Có | Có |
| Xem kết quả đã lưu | Có | Có | Có |
| Xem nguồn | Có | Có | Có |
| Lịch sử chat | Có | Có | Có |
| Giao diện ADMIN | Không | Không | Có |

“Có” vẫn phụ thuộc vai trò, chủ, loại và trạng thái. Không suy quyền API từ viewport. Dùng cùng hai ngưỡng cho CSS, logic hiển thị và truy cập route trực tiếp. Không thay bằng breakpoint gần nhất của Ant Design hoặc user agent.

```css
.document-viewer { display: grid; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 768px) {
  .document-viewer { gap: 1rem; }
}
@media (min-width: 1024px) {
  .document-viewer { grid-template-columns: 1fr 1fr; }
}
```

Đây là ví dụ bố cục, không bắt buộc chia đôi màn hình. Không chỉ ẩn bằng CSS nếu thao tác vẫn kích hoạt bằng bàn phím hoặc deep link.

## Review giao diện

Thử 767, 768, 1023 và 1024 CSS px trên Chrome, Edge, Firefox. Kiểm tra zoom, focus, thứ tự Tab, nhãn form, trạng thái bằng chữ thay vì chỉ màu, độ tương phản, tên dài và nguồn nhiều dòng. Modal và thanh công cụ không che nội dung hoặc nút. Ghi kết quả theo [testing](testing-convention.md).
