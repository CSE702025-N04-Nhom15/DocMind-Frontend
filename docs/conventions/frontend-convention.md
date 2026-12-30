# React · Tổ chức feature và luồng dữ liệu

Xem [hướng dẫn repo](../../AGENTS.md) để tìm SRS và hợp đồng backend. React 19, TypeScript strict, Vite, Ant Design, React Router và Axios. Không thêm thư viện state.

## Cấu trúc và chiều phụ thuộc

- `src/main.tsx` khởi tạo BrowserRouter và ConfigProvider. `App.tsx` ghép ứng dụng. `routes/` quản lý route và guard, `layouts/` chứa AuthLayout, MainLayout, AdminLayout.
- `features/` chia auth, dashboard, documents, chat, summaries, analysis, history và admin. Ví dụ `documents/pages/DocumentListPage.tsx` ghép màn hình, `components/` hiển thị, `hooks/useDocuments.ts` điều phối trạng thái, `api/document.api.ts` gọi HTTP, `types/` là hợp đồng và `schemas/` là quy tắc validation thực thi. Chỉ tạo khi dùng.
- `services/` chứa client HTTP và tích hợp chung như health. `components/ui/` dành cho UI cơ bản, `components/common/` cho tổ hợp dùng chung. `hooks/`, `types/`, `utils/` cấp ứng dụng không import ngược vào feature. Không import sâu nội bộ feature khác. Khi hai feature phối hợp, để page hoặc layout truyền dữ liệu qua props.
- `assets/` chứa tài nguyên đóng gói, `styles/` chứa style nền, `constants/` và `config/` chứa cấu hình công khai. Không tự thêm store chỉ vì có `stores/`.

## Chọn nơi giữ state

| Dữ liệu | Nơi sở hữu |
| --- | --- |
| Hồ sơ, đang xác minh phiên | AuthContext và useAuth, không chứa JWT |
| Modal, tab cục bộ | useState ở component gần nhất |
| Nhiều chuyển tiếp ràng buộc | useReducer trong hook của feature |
| Dữ liệu máy chủ, chat | Custom hook + Axios theo tài khoản, file và phiên |
| Form | Ant Design Form, không giữ bản sao từng field |
| Trang, lọc, thứ tự | useSearchParams cho dữ liệu không nhạy cảm, kiểm tra giá trị và quay về trang 1 khi đổi lọc |
| Dữ liệu suy ra | Tính từ nguồn hiện có, chỉ memo khi đo thấy cần |

Custom hook bắt đầu bằng use, gọi hook ở cấp cao nhất. Trả dữ liệu, trạng thái và hành động cụ thể. Không gọi mutation có tính lượt từ effect khi mount. Khi đổi tài khoản, file hoặc phiên, xóa kết quả cũ ngay, hủy hoặc bỏ response cũ. Không hiển thị data nếu khóa phạm vi không khớp.

```tsx
// Sai vì request trước có thể hoàn tất sau khi đã chuyển file
useEffect(() => { void getDocument(id).then(setDocument); }, [id]);

// Đúng về vòng đời request trong hook với state gắn phạm vi
useEffect(() => {
  const controller = new AbortController();
  const { signal } = controller;
  void getDocument(id, signal).then(
    data => { if (!signal.aborted) setResult({ userId, id, data }); },
    error => { if (!signal.aborted) setFailure({ userId, id, error }); },
  );
  return () => controller.abort();
}, [userId, id]);
```

Ví dụ giả định hàm API ổn định chuyển signal cho Axios. Khi render chỉ dùng kết quả hoặc lỗi của đúng userId và id, xóa lỗi cũ khi thử lại. Poll trạng thái PENDING/PROCESSING sau khi request trước xong. Dừng khi READY, FAILED, mất quyền, xóa, đổi phạm vi hoặc unmount. Dừng polling không hủy xử lý nền.

## API và routing

- Dùng Axios client chung cho nghiệp vụ, base URL `/api` qua proxy Vite. `API_TARGET` chỉ là địa chỉ đích của proxy. Không để khóa AI hoặc DB trong client. Không import Prisma model. Kiểm tra dữ liệu không tin cậy trước khi dùng.
- Service xử lý `response.data.data` và `response.data.meta` khi có. Health trả trực tiếp `{api, ai}`, download là binary, 204 không có body. Giữ `error.code`, `message` và `details` tùy chọn. Không phân nhánh theo chuỗi thông báo. Phân biệt lỗi mạng, hủy request và lỗi HTTP.
- JWT 24 giờ trong HttpOnly Cookie. Trình duyệt gửi cookie cùng origin, tuân thủ cơ chế CSRF đã thống nhất. Không đọc JWT, thêm bearer thủ công, tự refresh hoặc tự retry upload, gửi chat, tạo tóm tắt và phân tích.
- Dùng GET `/api/users/me` để khôi phục phiên. Protected route chờ xác minh xong mới điều hướng. Khách vào login, USER vào Dashboard, ADMIN vào quản trị khi màn hình cho phép. Không tin quyền lưu phía client. Chỉ dùng URL quay lại nội bộ hợp lệ.
- 401 trên route cần xác thực thì xóa state riêng và yêu cầu đăng nhập, tránh vòng lặp ở login. 403 phân biệt LOCKED và sai vai trò. 404 không tiết lộ chủ khác. 429 chặn đúng tác vụ, vẫn xem được lịch sử. Không dùng lỗi mạng làm bằng chứng đã logout.
- POST `/api/auth/logout` để server xóa cookie. Dọn state riêng, timer và request. Nếu lỗi phải báo phiên phía server chưa được xác nhận đã dọn.

Kiểm tra [component](component-convention.md), [responsive](styling-convention.md) và [test](testing-convention.md) trước khi bàn giao.
