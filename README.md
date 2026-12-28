# DocMind frontend
React, Vite, TypeScript, Ant Design. Trang đầu kiểm tra kết nối hai dịch vụ qua NestJS. Chưa có giao diện nghiệp vụ.

Dùng Node 22.12+ và mở terminal ở frontend.

```powershell
npm ci
npm test
npm run build
npm run dev
```

Mở http://localhost:5173. Khi API chưa chạy, trang hiển thị lỗi và cho phép thử lại. Vite chuyển /api đến http://127.0.0.1:3000. Sao chép .env.example thành .env nếu cần đổi API_TARGET. Khởi động lại Vite sau khi đổi.

Xem README của backend để chạy cả hệ thống bằng Docker Compose. Các tính năng mới đặt trong src/features. Chỉ đưa thành phần dùng chung vào src/components.
