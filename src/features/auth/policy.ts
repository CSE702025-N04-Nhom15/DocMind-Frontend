// Keep login compatible with addresses accepted before stricter registration checks.
export function validEmail(raw: string, register: boolean) {
  const email = raw.trim().toLowerCase();
  const [local, domain, ...extra] = email.split('@');
  if (email.length > 254 || !local || local.length > 64 || extra.length || !domain?.includes('.'))
    return false;
  const labels = domain.split('.');
  return (
    (!register || /^[a-z]{2,}$/.test(labels.at(-1) ?? '')) &&
    local.split('.').every((part) => /^[a-z0-9!#$%&'*+/=?^_{}|~-]+$/.test(part)) &&
    labels.every((part) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(part))
  );
}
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
