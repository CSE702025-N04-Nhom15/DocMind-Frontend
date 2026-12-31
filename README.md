# DocMind Frontend

Giao diện React, TypeScript, Vite và Ant Design 5. Đăng nhập tại `/login`, đăng ký tại `/register`. USER vào `/dashboard`. Quản lý tài liệu và chat chưa triển khai. ADMIN quản lý người dùng tại `/admin/dashboard` từ 1024 px. Trang kiểm tra kết nối và Swagger nằm ở `/health`.

Phiên dùng cookie HttpOnly do NestJS cấp. Client gọi `/api/users/me` khi tải trang và gửi `X-DocMind-CSRF: 1` qua Axios. Đặt `APP_ORIGIN` của backend trùng origin đang mở, kể cả khi đổi cổng preview. Khi đăng xuất, các tab cùng origin nhận thông báo qua BroadcastChannel.

## Chuẩn bị

Các lệnh dưới đây dùng PowerShell trên Windows. Cài Git và Node.js 22 LTS từ 22.13 hoặc 24 LTS kèm npm. Nếu chạy toàn hệ thống, mở Docker Desktop ở chế độ Linux containers với Docker Compose v2 trở lên. Chỉ cần cài Python 3.12 trên máy khi chạy FastAPI ngoài Docker.

### Hook và CI (P1)

Sau khi clone, chạy `npm ci` ở gốc repo để cài devDependencies và kích hoạt Husky qua `prepare`. Nếu đã có dependency, dùng `npm run prepare` để kích hoạt lại. Kiểm tra `git config --get core.hooksPath` trả về `.husky/_`. Không commit thư mục sinh tự động `.husky/_`.

Trước commit, [hook](.husky/pre-commit) chạy `npm run check:staged`. Có thể chạy lệnh này thủ công sau khi stage. Xem [phạm vi file](lint-staged.config.mjs). ESLint và Prettier kiểm tra các file phù hợp. Không dùng cờ tự sửa. Nếu một file có cả thay đổi đã stage và chưa stage, hook dừng trước khi lint để giữ nguyên hai phần. Hãy tách phần chưa muốn commit ra an toàn hoặc chỉ stage toàn bộ file khi muốn đưa tất cả thay đổi của file đó vào commit. Tránh sửa file khi hook đang chạy. Nếu lỗi, sửa đúng file, xem diff rồi stage lại phần cần thiết.

[GitHub Actions](.github/workflows/ci.yml) chạy khi push và khi có pull request, tắt Husky trên runner. Job web chạy npm ci, lint, format, Vitest và build bao gồm TypeScript. Không cần repo backend để chạy job này. CI không deploy ứng dụng và không tự cấu hình quy tắc chặn merge.

### Kiểm tra chất lượng code (P0)

Sau `npm ci`, chạy từ thư mục frontend. ESLint kiểm tra TypeScript có thông tin kiểu trong src, tests và vite.config.ts, bao gồm React Hooks trong component. Prettier kiểm tra các thư mục đó và một số file cấu hình. EditorConfig đặt UTF-8, LF và quy tắc thụt dòng trong editor có hỗ trợ.

~~~powershell
npm run lint
npm run format:check
npm test
npm run build
~~~

Dùng `npm run format` để ghi lại định dạng trong phạm vi script, rồi xem diff. Với Markdown, dùng Prettier cho từng file được chọn để tránh sửa hàng loạt. Không cần cài ESLint hoặc Prettier toàn máy.

### Tải mã nguồn lần đầu

Mở PowerShell tại thư mục bạn muốn dùng làm nơi chứa dự án. Nếu đã có hai repo, bỏ qua bước clone.

```powershell
git clone https://github.com/CSE702025-N04-Nhom15/DocMind-Backend.git backend
git clone https://github.com/CSE702025-N04-Nhom15/DocMind-Frontend.git frontend
```

Giữ hai thư mục cùng cấp. Tham số cuối mỗi lệnh đặt tên thư mục trên máy, vì `backend/docker-compose.yml` tìm giao diện tại `../frontend`.

```text
DocMind/
├── backend/    # NestJS, FastAPI, Prisma, Docker Compose
└── frontend/   # React, Vite
```

## Kiến trúc

```mermaid
flowchart LR
    Browser[Trình duyệt] --> Web[React và Vite · 5173]
    Web -->|/api| API[NestJS · 3000]
    API -->|/health| AI[FastAPI · 8000]
    API -->|Prisma migrate deploy| DB[(PostgreSQL và pgvector)]
```

Trang chủ kiểm tra kết nối API và dịch vụ AI. Kết quả này chưa kiểm tra database hay mô hình ngôn ngữ.

## Chạy giao diện

Nếu chỉ chạy frontend, bạn chỉ cần Git, Node.js và npm. Từ thư mục chứa hai repo, chạy các lệnh sau. Nếu đang ở `frontend`, bỏ qua dòng đầu.

```powershell
Set-Location frontend
npm ci
npm run dev
```

Mở [đăng nhập](http://localhost:5173/login). Khi chưa chạy backend, trang báo chưa thể xác minh phiên. Khởi động backend rồi nhấn **Thử lại**. Xem [trạng thái dịch vụ](http://localhost:5173/health) để kiểm tra API và AI. Dùng Ctrl+C để dừng Vite.

### Chạy toàn bộ hệ thống

Làm theo [hướng dẫn Docker Compose của backend](https://github.com/CSE702025-N04-Nhom15/DocMind-Backend#readme) để tạo `backend/.env` lần đầu. Nếu đã có tệp này, dừng Vite đang chạy rồi thực hiện từ `frontend`.

```powershell
Set-Location ../backend
docker compose up -d --build
docker compose ps
```

Mở [giao diện](http://localhost:5173) và [Swagger](http://localhost:3000/api/docs/). Chạy `docker compose down` từ `backend` để dừng các dịch vụ và giữ dữ liệu.

## Biến môi trường

| Biến | Mặc định trên máy | Trong Docker Compose | Công dụng |
| --- | --- | --- | --- |
| `API_TARGET` | `http://127.0.0.1:3000` | `http://api:3000` | Vite chuyển các yêu cầu bắt đầu bằng `/api` tới NestJS |

Với cổng mặc định, không cần tạo `frontend/.env`. Nếu NestJS chạy cổng khác, từ frontend chạy lệnh sau rồi chỉnh `API_TARGET` trong `.env` và khởi động lại Vite.

```powershell
if (!(Test-Path .env)) { Copy-Item .env.example .env }
```

Chỉ ghi địa chỉ gốc, ví dụ `http://127.0.0.1:3001`. Không thêm `/api` vào cuối. Không đưa mật khẩu database hoặc khóa AI vào frontend.

## Cấu trúc mã nguồn

| Đường dẫn | Trách nhiệm |
| --- | --- |
| `src/main.tsx` | Khởi tạo React, router và chủ đề Ant Design |
| `src/App.tsx` | Điều hướng, kiểm tra quyền, giới hạn màn hình quản trị và đăng xuất |
| `src/Health.tsx` | Trạng thái, nút kiểm tra lại và liên kết Swagger |
| `src/services/status.ts` | Gọi `/api/health`, chuyển kết quả thành thông báo tiếng Việt |
| `src/styles/`, `src/assets/`, `public/` | CSS, tài nguyên đóng gói và tệp tĩnh |
| `src/features/` | Dành cho auth, dashboard, documents, chat, summaries, analysis, history và admin |
| `src/features/documents/` | Chia theo api, components, hooks, pages, schemas và types của tài liệu |
| `src/components/`, `src/layouts/`, `src/routes/` | Dành cho thành phần dùng chung, bố cục và định tuyến |
| `src/hooks/`, `src/stores/`, `src/types/`, `src/utils/` | Dành cho logic tái sử dụng, trạng thái, kiểu dữ liệu và hàm tiện ích |
| `src/config/`, `src/constants/` | Dành cho cấu hình ứng dụng và hằng số |
| `vite.config.ts`, `tests/` | Proxy khi phát triển và xem trước, kiểm thử Vitest |

## Kiểm thử và build

Chạy từ `frontend` sau khi cài thư viện.

```powershell
npm test
npm run build
npm run preview
```

Vitest kiểm tra thông báo trạng thái. Lệnh build kiểm tra TypeScript và tạo `dist/`. Mở địa chỉ mà lệnh preview in ra. Nếu phục vụ `dist/` bằng máy chủ tĩnh khác, cần cấu hình chuyển tiếp `/api` ở máy chủ đó.

## Xử lý lỗi

| Hiện tượng | Cách xử lý |
| --- | --- |
| npm không tìm thấy package.json | Chạy `Get-Location` và kiểm tra bạn đang ở `frontend`. |
| Phiên bản Node không tương thích | Kiểm tra `node -v` và `npm -v`. Dùng Node 22 LTS từ 22.13 hoặc 24 LTS rồi chạy lại `npm ci`. |
| Vite chuyển sang cổng khác | Mở URL Vite hiển thị hoặc dừng bản đang chiếm cổng 5173. |
| Không kết nối được API | Mở http://127.0.0.1:3000/api/health nếu dùng cổng mặc định. Nếu API hoạt động, kiểm tra `API_TARGET` rồi khởi động lại Vite. |
| Dịch vụ AI chưa sẵn sàng | NestJS đã phản hồi. Kiểm tra FastAPI theo [README backend](https://github.com/CSE702025-N04-Nhom15/DocMind-Backend#readme). |
| Docker không tìm thấy frontend | Đặt `frontend` cạnh `backend` đúng như phần clone, kiểm tra `frontend/Dockerfile` tồn tại. |
