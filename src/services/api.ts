import axios from 'axios';
export const api = axios.create({
  baseURL: '/api',
  timeout: 15000,
  headers: { 'X-DocMind-CSRF': '1' },
});
export function errorCode(e: unknown): string | undefined {
  return axios.isAxiosError(e) ? e.response?.data?.error?.code : undefined;
}
const messages: Record<string, string> = {
  AUTH_INVALID_CREDENTIALS: 'Email hoặc mật khẩu không đúng.',
  ACCOUNT_LOCKED: 'Tài khoản của bạn đã bị khóa. Vui lòng liên hệ quản trị viên.',
  AUTH_FORBIDDEN: 'Bạn không có quyền thực hiện thao tác này.',
  VALIDATION_ERROR: 'Dữ liệu không hợp lệ. Vui lòng kiểm tra lại.',
  CSRF_INVALID: 'Yêu cầu bị từ chối. Kiểm tra địa chỉ truy cập DocMind.',
  USER_NOT_FOUND: 'Không tìm thấy người dùng.',
};
export function describeError(e: unknown) {
  return messages[errorCode(e) ?? ''] ?? 'Không thể kết nối máy chủ. Vui lòng thử lại.';
}
