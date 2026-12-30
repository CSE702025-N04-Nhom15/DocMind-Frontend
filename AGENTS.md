# DocMind Frontend · React và Vite

Giữ React, TypeScript strict, Vite, Ant Design, React Router và Axios. Repo độc lập, một người phát triển trong 10 tuần. Trình duyệt chỉ gọi NestJS qua `/api`.

## Tra cứu

- Đọc [README](README.md) và convention phù hợp. Với phạm vi hoặc thiết kế, tra `../backend/docs/DocMind_MVP_10_tuan.md` và `../backend/docs/requirements/SRS.md`. SRS v1.0 quyết định nghiệp vụ.
- Nếu thiếu repo bên cạnh, tra [tài liệu backend](https://github.com/CSE702025-N04-Nhom15/DocMind-Backend/tree/main/docs) khi có quyền. Dùng requirements, conventions/api-convention.md, security-convention.md và git-convention.md. Không đoán hợp đồng còn thiếu. Hỏi khi thiếu quyết định quan trọng và tiếp tục phần độc lập.
- Đối chiếu Swagger và kiểm thử thực tế. Phân biệt thiết kế với API đã chạy.

| Chủ đề | Tài liệu |
| --- | --- |
| Feature, hooks, Axios, router | [Frontend](docs/conventions/frontend-convention.md) |
| Props, form, tái sử dụng | [Component](docs/conventions/component-convention.md) |
| Token và NFR-02 | [Styling](docs/conventions/styling-convention.md) |
| Vitest, trình duyệt và AC-N02 | [Testing](docs/conventions/testing-convention.md) |

MUST là bắt buộc, MUST NOT là cấm, SHOULD và SHOULD NOT là khuyến nghị, MAY là tùy chọn. Chỉ dẫn trực tiếp là bắt buộc trừ khi ghi khác. Convention mô tả chuẩn triển khai, không xác nhận tính năng đã có.

## Ràng buộc

- React Context cho hồ sơ và trạng thái xác thực. JWT 24 giờ chỉ trong HttpOnly Cookie. Không lưu token trong JS, không refresh. Tuân thủ CSRF của backend.
- Dữ liệu server qua hooks và Axios, form qua Ant Design, bộ lọc qua URL khi không nhạy cảm. Không thêm thư viện state.
- Dọn state riêng, hủy request và polling khi đổi phạm vi. Kiểm tra quyền thật tại backend, không dựa vào route hoặc chiều rộng màn hình.
- GitHub Flow, nhánh ngắn như `feature/auth`, Conventional Commits, PR cho thay đổi quan trọng, mặc định squash. Đối chiếu tác động từng repo.

## Quy tắc làm việc

- Trao đổi bằng tiếng Việt trừ khi được yêu cầu khác. Đặt tên file, class, biến và hàm bằng tiếng Anh.
- Đọc tài liệu, code và test liên quan trước khi sửa. Tìm module, component và utility có thể tái sử dụng. Chỉ sửa phần liên quan, không nhân bản logic hay tạo abstraction dự phòng.
- Tự quyết chi tiết kỹ thuật thông thường trong phạm vi duyệt. Hỏi trước khi thiếu quyết định nghiệp vụ quan trọng, đổi SRS, kiến trúc, phá tương thích API, thêm dependency hoặc nâng major. Đánh giá nhu cầu và phương án dùng thư viện sẵn có trước khi hỏi.
- Khi đổi API, kiểm tra cả React, NestJS và FastAPI. Cập nhật hợp đồng, test, tài liệu và truy vết nếu nghiệp vụ thay đổi. Ghi rõ phần không truy cập được.
- Dùng dữ liệu giả. Không hardcode secret, API key hay mật khẩu. Không ghi token, nội dung riêng vào log. Không dùng `any` nếu thiếu lý do kỹ thuật cụ thể. Không bỏ qua TypeScript, ESLint hoặc sửa yếu, xóa test để qua kiểm tra.

## Quyền thao tác

- Kiểm tra `git status -sb`, diff và nhánh trong từng repo. Bảo toàn thay đổi của người dùng, dừng phần xung đột. Không tự stash hay ghi đè.
- Hỏi trước khi tạo hoặc chuyển branch, tạo worktree hay áp dụng migration vào database hiện có. Duyệt thiết kế không cấp các quyền này.
- Commit, push, tạo PR, merge chỉ khi được yêu cầu đúng thao tác. Cấm force push, Git phá hủy dữ liệu, reset hoặc xóa database, sửa migration đã áp dụng.
- Không tự động thao tác Git theo skill. Chỉ tạo file thiết kế, kế hoạch hoặc nhật ký quy trình khi thực sự cần và đã được phép.

## Kết thúc nhiệm vụ

Chạy kiểm tra an toàn tương ứng với thay đổi. Không giả lập build, test, lint hoặc review. Không báo hoàn tất khi chưa kiểm chứng. Báo ngắn gọn theo năm mục.

1. Việc đã làm.
2. File thay đổi.
3. Kết quả build, test và kiểm tra thực tế.
4. Vấn đề còn lại, phần chưa kiểm chứng và lý do.
5. Cách kiểm tra thủ công nếu cần.

## Chọn Superpowers theo nhiệm vụ

Đầu phiên đọc `.agents/skills/using-superpowers/SKILL.md` tại workspace DocMind nếu có. Dùng tên skill trực tiếp trong Codex, ưu tiên skill người dùng chỉ định. Nếu thiếu, kiểm tra danh sách khả dụng, không tự cài hay giả định đã chạy. Dùng quy tắc tại đây và báo nếu thiếu skill bắt buộc cản trở công việc.

| Tình huống | Skill và điểm dừng |
| --- | --- |
| Phân tích, giải thích | `using-superpowers` để chọn skill, chỉ đọc nếu không được giao sửa |
| Tính năng hoặc thiết kế mới | `brainstorming`, chờ duyệt thiết kế rồi `writing-plans` |
| Triển khai theo kế hoạch | `executing-plans` trong phạm vi đã duyệt |
| Hành vi kiểm thử được | `test-driven-development`, chứng kiến test thất bại đúng nguyên nhân rồi sửa và cải thiện |
| Lỗi | `systematic-debugging` tìm nguyên nhân gốc trước khi sửa, thêm test hồi quy |
| Thay đổi lớn hoặc rủi ro cao | `requesting-code-review`, kiểm tra quyền, lỗi, phục hồi và phạm vi ảnh hưởng |
| Nhận phản hồi | `receiving-code-review`, xác minh trước khi áp dụng |
| Trước khi báo xong | `verification-before-completion` với bằng chứng mới |
| Cần cô lập | `using-git-worktrees` sau khi kiểm tra Git và được phép |
| Kết thúc nhánh | `finishing-a-development-branch` để trình bày lựa chọn, tuân thủ quyền Git |

Sửa tài liệu hoặc thay đổi nhỏ không có thiết kế mới chỉ cần kiểm tra phù hợp. Không ép chạy mọi skill.

## Kiểm chứng từ frontend

- Khi đã có dependency, chạy `npm test` và `npm run build`. Kiểm tra bằng trình duyệt khi thay đổi UI.
- Kiểm tra 767, 768, 1023 và 1024 CSS px trên Chrome, Edge, Firefox khi liên quan NFR-02. Báo riêng những tổ hợp chưa thử.
- Không xem dữ liệu mock là bằng chứng tích hợp thật. Không dùng biến phía trình duyệt cho khóa AI hoặc mật khẩu DB.
