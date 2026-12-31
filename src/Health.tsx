import { useEffect, useState } from 'react';
import { Button, Tag } from 'antd';
import { checkHealth, describeStatus, type Health } from './services/status';

export default function HealthPage() {
  const [health, setHealth] = useState<Health | null>(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    setLoading(true);
    setHealth(await checkHealth());
    setLoading(false);
  }

  useEffect(() => {
    void refresh();
  }, []);

  return (
    <main className="health">
      <header>
        <b>DocMind</b>
        <span>Môi trường phát triển</span>
      </header>
      <section>
        <small>KIỂM TRA KẾT NỐI</small>
        <h1 aria-live="polite">{loading ? 'Đang kiểm tra…' : describeStatus(health)}</h1>
        {['NestJS API', 'FastAPI · AI'].map((label, i) => {
          const ready = i === 0 ? !!health : health?.ai === 'ok';
          const unknown = loading || (i === 1 && !health);
          return (
            <div className="row" key={label}>
              {label}
              <Tag color={unknown ? 'default' : ready ? 'green' : 'orange'}>
                {unknown ? 'Chưa xác định' : ready ? 'Đã kết nối' : 'Mất kết nối'}
              </Tag>
            </div>
          );
        })}
        <footer>
          <Button type="primary" loading={loading} onClick={() => void refresh()}>
            Kiểm tra lại
          </Button>
          <a href="/api/docs/" target="_blank" rel="noreferrer">
            Tài liệu API ↗
          </a>
        </footer>
      </section>
    </main>
  );
}
