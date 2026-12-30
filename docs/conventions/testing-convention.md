# Kiểm thử React · Vitest và kiểm tra trình duyệt

Ưu tiên bảo mật và quyền sở hữu, nghiệp vụ SRS, RAG và nguồn, phục hồi rồi coverage. Đọc [hướng dẫn repo](../../AGENTS.md) và [ma trận responsive](styling-convention.md).

## Tự động hóa hiện có

- Từ frontend khi đã có dependency, chạy `npm test` cho Vitest và `npm run build` cho TypeScript cùng Vite. `tests/status.test.ts` chỉ kiểm tra mô tả trạng thái, không chứng minh flow nghiệp vụ đã hoạt động.
- Viết test thất bại đúng hành vi trước khi sửa, sau đó chạy lại và refactor. Dùng `*.test.ts` cho logic và `*.test.tsx` khi có môi trường render được duyệt. Không mặc định đã có DOM, React Testing Library, coverage provider hay E2E.
- Mock tại biên Axios với dữ liệu giả, kiểm tra cả request, status và mapping. Không mock hàm đang kiểm thử. Dọn mock, timer và request sau từng case. Dùng promise điều khiển được để đảo thứ tự phản hồi.
- Nếu chưa có công cụ render hook hoặc component, kiểm tra logic thuần bằng Vitest và kiểm tra tương tác thật bằng trình duyệt. Không tự cài package hoặc báo đã chạy component test.

## Ma trận hồi quy theo thay đổi

| Khu vực | Thao tác | Kết quả |
| --- | --- | --- |
| Phiên | Reload, 401, 403 LOCKED, logout lỗi | Chờ xác minh, không lộ UI riêng, không lặp redirect hoặc báo logout sai |
| Vai trò | ADMIN mở route file, USER vào admin | Chặn UI và đối chiếu từ chối thật của API khi có backend |
| Form | Hai mật khẩu khác nhau, đổi file A sang B, bấm submit hai lần | Báo đúng field, consent về trống, không gửi trùng |
| Danh sách | Đổi lọc khi đang ở trang 3, tải rỗng và mất mạng | Về trang 1, phân biệt loading, empty và error |
| Tài liệu | Chọn A rồi B, A trả sau, đổi tài khoản | Không hiện dữ liệu hoặc lỗi A trên B, dừng timer cũ |
| Processing | PENDING → PROCESSING → READY hoặc FAILED | Ngừng polling, retry chỉ từ FAILED |
| Chat | Đổi session, hỏi thiếu căn cứ, mở nguồn PDF và DOCX | Không trộn lịch sử, không tạo nguồn giả, đúng trang hoặc mục |
| Quota | 429 khi tạo lại, timeout, mở kết quả lưu | Hiện đúng lỗi, giữ bản cũ và nguồn, không gọi lại AI khi xem |
| Xóa | Hủy rồi thử lại và xác nhận | Hủy không gửi lệnh, xác nhận không tiếp tục hiển thị file đã mất quyền |

## Kiểm tra thủ công

1. Với AC-N02 dùng tài khoản giả USER và ADMIN, tài liệu READY có kết quả lưu. Chạy 12 dòng NFR-02 trên Chrome, Edge và Firefox ở 767, 768, 1023 và 1024 CSS px. Ghi browser, chiều rộng, vai trò, thao tác, mong đợi và thực tế.
2. Thử đổi kích thước khi đang mở route, reload URL trực tiếp, Tab, Enter, Escape, focus sau modal và thông báo cho trình đọc màn hình. Kiểm tra tên dài và lỗi nhiều dòng.
3. Phân biệt mock với tích hợp thật. Không kết luận server phân quyền đúng chỉ vì nút bị ẩn. Khi có thay đổi API, phối hợp smoke và test backend. Ghi rõ các trường hợp chưa chạy.

SHOULD đạt line coverage frontend ≥ 65%, module critical ≥ 90%. Chưa chặn CI. Không bỏ test quyền, nguồn hoặc phục hồi dù đã đạt coverage.
