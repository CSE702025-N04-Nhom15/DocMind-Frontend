import { useState, useRef, useEffect } from 'react';
import { Alert, Button, Form, Input, type InputProps, type InputRef } from 'antd';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { api, describeError, errorCode } from '../../services/api';
import { checks, validEmail } from './policy';
import { useAuth } from './Session';
import { Logo, Illustration, FieldIcon } from './Artwork';

const notices: Record<string, string> = {
  registered: 'Đăng ký thành công! Vui lòng đăng nhập để tiếp tục sử dụng DocMind.',
  logout: 'Đăng xuất thành công.',
  expired: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại để tiếp tục.',
  locked: 'Tài khoản của bạn đã bị khóa. Vui lòng liên hệ quản trị viên.',
};
const required = { required: true, message: 'Vui lòng nhập thông tin này.' };
interface Values {
  email: string;
  password: string;
  confirmPassword?: string;
}
function Password(props: InputProps) {
  const [visible, show] = useState(false);
  return (
    <Input
      {...props}
      prefix={<FieldIcon />}
      type={visible ? 'text' : 'password'}
      suffix={
        <button
          disabled={props.disabled}
          className="eye"
          type="button"
          onClick={() => show(!visible)}
          aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
        >
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path d="M2 12Q12 -4 22 12Q12 28 2 12Z" />
            <circle cx="12" cy="12" r="3" />
            {visible && <path d="M2 2L22 22" />}
          </svg>
        </button>
      }
    />
  );
}
function Checklist() {
  const value = Form.useWatch<string>('password') ?? '';
  const passed = checks(value);
  return (
    <ul className="criteria" aria-label="Điều kiện mật khẩu">
      {['Ít nhất 8 ký tự', 'Một chữ hoa', 'Một chữ thường', 'Một chữ số'].map((text, i) => (
        <li key={text} className={passed[i] ? 'met' : ''}>
          <span aria-label={passed[i] ? 'Đã đạt' : 'Chưa đạt'}>{passed[i] ? '✓' : '○'}</span> {text}
        </li>
      ))}
    </ul>
  );
}
export function AuthPage({ register = false }: { register?: boolean }) {
  const [form] = Form.useForm<Values>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const pending = useRef(false);
  const email = useRef<InputRef>(null);
  const navigate = useNavigate();
  const { state } = useLocation();
  const { login } = useAuth();
  const [notice, setNotice] = useState<string>(state?.notice ?? '');
  useEffect(() => {
    if (notice === 'registered') email.current?.focus();
  }, [notice]);
  async function submit(values: Values) {
    if (pending.current) return;
    pending.current = true;
    setError('');
    setNotice('');
    setBusy(true);
    try {
      const body = { ...values, email: values.email.trim().toLowerCase() };
      if (register) {
        await api.post('/auth/register', body);
        void navigate('/login', {
          replace: true,
          state: { notice: 'registered', from: state?.from },
        });
      } else {
        await api.post('/auth/login', body);
        login();
      }
    } catch (e) {
      if (errorCode(e) === 'AUTH_EMAIL_ALREADY_EXISTS') {
        form.setFields([{ name: 'email', errors: ['Email đã được đăng ký.'] }]);
        requestAnimationFrame(() => email.current?.focus());
      } else setError(describeError(e));
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  return (
    <main className="auth">
      <aside>
        <Logo />
        <div className="hero">
          <h2>
            Mỗi câu trả lời,
            <br />
            một nguồn rõ ràng.
          </h2>
          <Illustration />
        </div>
      </aside>
      <section>
        <div className="box">
          <Logo />
          <h1>{register ? 'Tạo tài khoản' : 'Chào mừng trở lại'}</h1>
          <p>
            {register
              ? 'Đăng ký để bắt đầu sử dụng DocMind.'
              : 'Tiếp tục làm việc với tài liệu của bạn.'}
          </p>
          {error || notices[notice] ? (
            <Alert
              showIcon
              type={
                error || notice === 'locked'
                  ? 'error'
                  : notice === 'expired'
                    ? 'warning'
                    : 'success'
              }
              message={error || notices[notice]}
            />
          ) : null}
          <Form
            form={form}
            layout="vertical"
            requiredMark={false}
            disabled={busy}
            aria-busy={busy}
            validateTrigger="onBlur"
            onValuesChange={(changed) => {
              setError('');
              setNotice('');
              const keys = Object.keys(changed) as (keyof Values)[];
              if (keys.includes('password') && form.getFieldValue('confirmPassword'))
                keys.push('confirmPassword');
              const invalid = keys.filter(
                (k) =>
                  (k === 'confirmPassword' && !('confirmPassword' in changed)) ||
                  form.getFieldError(k).length,
              );
              if (invalid.length) void form.validateFields(invalid).catch(() => undefined);
            }}
            onFinish={(v) => void submit(v)}
            onFinishFailed={({ errorFields }) =>
              form.scrollToField(errorFields[0].name, { focus: true, block: 'center' })
            }
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[
                required,
                {
                  validator: (_, value: string) =>
                    !value || validEmail(value, register)
                      ? Promise.resolve()
                      : Promise.reject(Error('Email không đúng định dạng.')),
                  message: 'Email không đúng định dạng.',
                },
              ]}
            >
              <Input
                ref={email}
                prefix={<FieldIcon mail />}
                autoComplete="username"
                placeholder="ban@example.com"
                inputMode="email"
              />
            </Form.Item>
            <Form.Item
              label="Mật khẩu"
              name="password"
              extra={register ? <Checklist /> : null}
              rules={
                register
                  ? [
                      required,
                      {
                        validator: (_, value: string) =>
                          !value || checks(value).every(Boolean)
                            ? Promise.resolve()
                            : Promise.reject(Error('Mật khẩu chưa đủ điều kiện.')),
                      },
                    ]
                  : [required]
              }
            >
              <Password
                disabled={busy}
                autoComplete={register ? 'new-password' : 'current-password'}
              />
            </Form.Item>
            {register && (
              <Form.Item
                label="Xác nhận mật khẩu"
                name="confirmPassword"
                rules={[
                  required,
                  {
                    validator: (_, v) =>
                      !v || v === form.getFieldValue('password')
                        ? Promise.resolve()
                        : Promise.reject(Error('Mật khẩu không khớp.')),
                  },
                ]}
              >
                <Password disabled={busy} autoComplete="new-password" />
              </Form.Item>
            )}
            <Button block loading={busy} type="primary" htmlType="submit">
              {register
                ? busy
                  ? 'Đang đăng ký…'
                  : 'Đăng ký'
                : busy
                  ? 'Đang đăng nhập…'
                  : 'Đăng nhập'}
            </Button>
          </Form>
          <footer>
            {register ? 'Đã có tài khoản?' : 'Chưa có tài khoản?'}{' '}
            <Link
              aria-disabled={busy}
              onClick={(e) => {
                if (busy) e.preventDefault();
              }}
              state={{ from: state?.from }}
              to={register ? '/login' : '/register'}
            >
              {register ? 'Đăng nhập' : 'Đăng ký'}
            </Link>
          </footer>
        </div>
      </section>
    </main>
  );
}
