import { useState, useSyncExternalStore, type ReactNode } from 'react';
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { Alert, Button, Empty, Modal, Result } from 'antd';
import Health from './Health';
import { AuthPage } from './features/auth/AuthPage';
import { SessionProvider, useAuth } from './features/auth/Session';
import { destination, type Role } from './features/auth/policy';
import { Logo } from './features/auth/Artwork';
import { Users } from './features/admin/Users';

function GuestRoute({ register = false }: { register?: boolean }) {
  const { user } = useAuth();
  const { state } = useLocation();
  return user ? (
    <Navigate replace to={destination(user.role, state?.from)} />
  ) : (
    <AuthPage key={register ? 'register' : 'login'} register={register} />
  );
}
const desktop = window.matchMedia('(min-width:1024px)');
function subscribe(callback: () => void) {
  desktop.addEventListener('change', callback);
  return () => desktop.removeEventListener('change', callback);
}
function AdminViewportGuard() {
  const wide = useSyncExternalStore(subscribe, () => desktop.matches);
  return wide ? (
    <Users />
  ) : (
    <Result
      status="info"
      title="Giao diện quản trị chưa hỗ trợ kích thước màn hình này"
      subTitle="Vui lòng sử dụng máy tính hoặc mở rộng cửa sổ đến ít nhất 1024 px để tiếp tục."
    />
  );
}
function RoleGuard({ role, children }: { role: Role; children: ReactNode }) {
  const { user } = useAuth();
  if (!user) return null;
  return user.role === role ? (
    children
  ) : (
    <Result
      status="403"
      title="403"
      subTitle="Bạn không có quyền truy cập trang này."
      extra={<Link to={destination(user.role)}>Quay về Dashboard</Link>}
    />
  );
}
function ProtectedRoute({ role }: { role: Role }) {
  const { user, logout } = useAuth();
  const loc = useLocation();
  const [open, toggle] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  if (!user) return <Navigate replace to="/login" state={{ from: loc.pathname + loc.search }} />;
  async function confirm() {
    if (busy) return;
    setBusy(true);
    try {
      await logout();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="workspace">
      <header>
        <Logo />
        <span className="email">{user.email}</span>
        <Button onClick={() => toggle(true)}>Đăng xuất</Button>
      </header>
      <section>
        <RoleGuard role={role}>
          {role === 'ADMIN' ? (
            <AdminViewportGuard />
          ) : (
            <>
              <h1>Tài liệu của tôi</h1>
              <Empty description="Chức năng quản lý tài liệu đang được phát triển." />
            </>
          )}
        </RoleGuard>
      </section>
      <Modal
        title="Xác nhận đăng xuất"
        open={open}
        okText="Đăng xuất"
        cancelText="Hủy"
        okButtonProps={{ danger: true }}
        confirmLoading={busy}
        onOk={() => void confirm()}
        onCancel={() => {
          if (!busy) toggle(false);
        }}
      >
        <p>Bạn có chắc chắn muốn đăng xuất khỏi DocMind không?</p>
        {failed && (
          <Alert type="error" message="Chưa xác nhận được việc xóa phiên. Vui lòng thử lại." />
        )}
      </Modal>
    </main>
  );
}
export default function App() {
  return (
    <Routes>
      <Route path="/health" element={<Health />} />
      <Route
        path="*"
        element={
          <SessionProvider>
            <Routes>
              <Route path="/" element={<Navigate replace to="/login" />} />
              <Route path="/login" element={<GuestRoute />} />
              <Route path="/register" element={<GuestRoute register />} />
              <Route path="/dashboard" element={<ProtectedRoute role="USER" />} />
              <Route path="/admin/dashboard" element={<ProtectedRoute role="ADMIN" />} />
              <Route
                path="*"
                element={
                  <Result
                    status="404"
                    title="404"
                    subTitle="Không tìm thấy trang."
                    extra={<Link to="/">Về trang chủ</Link>}
                  />
                }
              />
            </Routes>
          </SessionProvider>
        }
      />
    </Routes>
  );
}
