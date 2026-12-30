# React component · Trách nhiệm và tái sử dụng

Đọc cùng [kiến trúc feature](frontend-convention.md) và [styling](styling-convention.md).

## Chọn vị trí

1. Chỉ một màn hình cần thì đặt cạnh page hoặc trong components của feature. Ví dụ DocumentUploadForm, ChatMessage, AnalysisFindingCard. Component biết BR hoặc API của documents vẫn thuộc documents dù dashboard dùng lại.
2. Khi nhiều feature thực sự cần cùng hành vi, tách phần độc lập có props rõ ràng. Ví dụ EmptyState và ErrorState dùng chung vào `src/components/common/`. Kiểm tra đã có thành phần tương đương chưa.
3. Chỉ tạo `components/ui/` wrapper khi bổ sung hành vi hoặc chuẩn tương tác dùng chung mà token và props Ant Design chưa giải quyết. Không gom các màn hình chỉ vì trông giống nhau. Nếu cần nhiều cờ theo từng domain, giữ phần nghiệp vụ tại feature.

## Viết component

- Functional component và tên file PascalCase khớp nhau. Interface `<Name>Props` cho props dạng object, type cho union. Đặt callback dạng onRetry, handler nội bộ dạng handleRetry, boolean dạng isLoading hoặc canRetry. Không sửa props hoặc state tại chỗ.
- Page gọi hook và kết hợp component. UI dùng chung nhận dữ liệu tối thiểu và phát sự kiện. Không đọc global store hoặc tự gọi endpoint nghiệp vụ. Dùng key ổn định từ ID khi danh sách có thể thay đổi.
- Bóc tách theo trách nhiệm, không theo số dòng. Không thêm memo, useMemo, useCallback đại trà. Đo bằng profiler trước khi tối ưu. Tránh render toàn bộ nội dung file khi chỉ cần đoạn nguồn.

```tsx
// Sai vì mất kiểu và gắn UI với toàn bộ đối tượng
function RetryButton({ document }: any) {
  return <div onClick={document.retry}>Thử lại</div>;
}

// Đúng khi parent quyết định điều kiện hiển thị, hook thực hiện retry
interface RetryActionProps {
  isPending: boolean;
  onRetry: () => void;
}

function RetryAction({ isPending, onRetry }: RetryActionProps) {
  return (
    <Button loading={isPending} disabled={isPending} onClick={onRetry}>
      Thử lại
    </Button>
  );
}
```

Không tạo component chỉ để đổi tên Button. Trong ví dụ này cha chỉ cung cấp hành động cho file FAILED của chủ. Backend vẫn kiểm tra trạng thái.

## Form và phản hồi

- Ant Design Form quản lý giá trị và lỗi. Dùng label rõ, rules theo SRS, xác nhận mật khẩu khớp. Ánh xạ VALIDATION_ERROR theo field được biết, lỗi chung hiển thị tại form. Không đưa HTML từ server vào DOM.
- Upload đúng một file, loại do USER chọn và checkbox đồng ý mặc định bỏ trống, reset khi đổi file. Kiểm tra 20 MB theo byte thập phân và định dạng ở client khi có thể. Chặn submit trùng. Không tuyên bố file hợp lệ trước kiểm tra độc lập của backend.
- Tách lần tải đầu, đang cập nhật, thành công rỗng và lỗi. Không hiện “Chưa có tài liệu” trong lúc lỗi. Giữ bản tóm tắt hoặc phân tích cũ cùng nguồn khi tạo lại thất bại trong cùng phạm vi. Khi đổi file không giữ bản cũ.
- Hiển thị thiếu bằng chứng như kết quả hợp lệ kèm gợi ý, không tạo link nguồn giả. Mỗi ý có căn cứ mở được từng nguồn. Render nội dung người dùng và AI dưới dạng text an toàn, không dùng dangerouslySetInnerHTML cho dữ liệu thô.
- Dùng button thật, tên truy cập được cho icon, focus rõ, đưa focus về nút mở khi đóng modal. Báo thay đổi bằng aria-live khi cần, không đọc lại cả lịch sử chat. Xác nhận trước khi xóa, hủy không gửi request.

Kiểm tra bằng bàn phím, dữ liệu rỗng, lỗi, retry, click lặp và thay đổi tài liệu nhanh theo [testing](testing-convention.md).
