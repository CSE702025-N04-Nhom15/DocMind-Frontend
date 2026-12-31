import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  useCallback,
  useRef,
  type ReactNode,
} from 'react';
import { Button, Result, Spin } from 'antd';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { api, errorCode } from '../../services/api';
import { sessionFailure, type Profile } from './policy';

interface Session {
  user: Profile | null;
  login: () => void;
  logout: () => Promise<void>;
}
const Context = createContext<Session | null>(null);
export function useAuth() {
  const session = useContext(Context);
  if (!session) throw Error('Missing session provider');
  return session;
}
export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null);
  const [phase, setPhase] = useState<'pending' | 'ready' | 'failed' | 'logoutFailed'>('pending');
  const navigate = useNavigate();
  const channel = useRef<BroadcastChannel | null>(null);
  const generation = useRef(0);
  const reset = useCallback(
    (notice: 'locked' | 'expired' | 'logout') => {
      generation.current++;
      setUser(null);
      setPhase('ready');
      const from = notice === 'expired' ? location.pathname + location.search : undefined;
      void navigate('/login', { replace: true, state: { notice, from } });
    },
    [navigate],
  );
  const refresh = useCallback(
    async (signal?: AbortSignal) => {
      const current = ++generation.current;
      setPhase('pending');
      try {
        const { data } = await api.get<{ data: Profile }>('/users/me', { signal });
        if (current !== generation.current) return;
        if (!data.data?.id) throw Error('Invalid profile');
        setUser(data.data);
      } catch (e) {
        if (current !== generation.current || signal?.aborted) return;
        const code = errorCode(e);
        if (code === 'ACCOUNT_LOCKED' || code === 'AUTH_TOKEN_EXPIRED') {
          reset(code === 'ACCOUNT_LOCKED' ? 'locked' : 'expired');
          return;
        }
        if (code !== 'AUTH_TOKEN_INVALID') {
          setPhase('failed');
          return;
        }
        setUser(null);
      }
      setPhase('ready');
    },
    [reset],
  );
  // Bootstrap once. Route transitions must not trigger another profile request.
  const initial = useRef(refresh);
  useEffect(() => {
    const controller = new AbortController();
    void initial.current(controller.signal);
    return () => controller.abort();
  }, []);
  useEffect(() => {
    const bus =
      typeof BroadcastChannel === 'function' ? new BroadcastChannel('docmind-session') : null;
    channel.current = bus;
    if (bus)
      bus.onmessage = (event) => {
        if (event.data === 'login') void refresh();
        else if (event.data === 'logout' || event.data === 'locked') reset(event.data);
      };
    const restore = (event: PageTransitionEvent) => {
      if (event.persisted) void refresh();
    };
    window.addEventListener('pageshow', restore);
    return () => {
      bus?.close();
      window.removeEventListener('pageshow', restore);
    };
  }, [refresh, reset]);
  // Register before child components start their first protected request.
  useLayoutEffect(() => {
    if (!user) return;
    const current = generation.current;
    const id = api.interceptors.response.use(undefined, (e: unknown) => {
      if (
        axios.isAxiosError(e) &&
        current === generation.current &&
        e.config?.url !== '/users/me'
      ) {
        const reason = sessionFailure(e.response?.status, errorCode(e));
        if (reason) {
          reset(reason);
          if (reason === 'locked') channel.current?.postMessage('locked');
        }
      }
      return Promise.reject(e);
    });
    return () => api.interceptors.response.eject(id);
  }, [user, reset]);
  function login() {
    // Concurrent tabs share the cookie. Read its current owner after login.
    void refresh();
    channel.current?.postMessage('login');
  }
  async function logout() {
    const current = ++generation.current;
    setUser(null);
    setPhase('pending');
    try {
      await api.post('/auth/logout');
    } catch {
      if (current === generation.current) setPhase('logoutFailed');
      return;
    }
    if (current !== generation.current) return;
    reset('logout');
    channel.current?.postMessage('logout');
  }
  if (phase === 'logoutFailed')
    return (
      <Result
        status="warning"
        title="Chưa xác nhận được việc xóa phiên."
        extra={<Button onClick={() => void logout()}>Thử đăng xuất lại</Button>}
      />
    );
  if (phase === 'pending')
    return (
      <main className="center" role="status">
        <Spin />
        Đang xác minh phiên…
      </main>
    );
  if (phase === 'failed')
    return (
      <Result
        status="warning"
        title="Chưa thể xác minh phiên đăng nhập"
        extra={<Button onClick={() => void refresh()}>Thử lại</Button>}
      />
    );
  return <Context.Provider value={{ user, login, logout }}>{children}</Context.Provider>;
}
