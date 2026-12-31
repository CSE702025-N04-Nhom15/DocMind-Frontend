export type Role = 'ADMIN' | 'USER';
export interface Profile {
  id: string;
  email: string;
  role: Role;
  status: 'ACTIVE';
  createdAt: string;
}
export function checks(password: string) {
  return [
    Array.from(password).length >= 8,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /[0-9]/.test(password),
  ];
}
export function destination(role: Role, from?: unknown) {
  const home = role === 'ADMIN' ? '/admin/dashboard' : '/dashboard';
  return typeof from === 'string' && from.split('?')[0] === home ? from : home;
}
export function sessionFailure(status?: number, code?: string) {
  if (status === 403 && code === 'ACCOUNT_LOCKED') return 'locked';
  if (status === 401 && code !== 'AUTH_INVALID_CREDENTIALS') return 'expired';
  return null;
}
