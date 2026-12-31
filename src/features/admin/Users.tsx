import { useEffect, useState } from 'react';
import { Alert, Button, Input, Select, Table, Tag, Modal } from 'antd';
import { useSearchParams } from 'react-router-dom';
import { api, describeError } from '../../services/api';
interface Row {
  id: string;
  email: string;
  createdAt: string;
  status: 'ACTIVE' | 'LOCKED';
}
interface Page {
  data: Row[];
  meta: { totalItems: number };
}
export function Users() {
  const [params, update] = useSearchParams();
  const status = params.get('status') || undefined;
  const page = Number(params.get('page')) || 1;
  const [email, search] = useState('');
  const [result, setResult] = useState<Page>();
  const [error, report] = useState('');
  const [version, reload] = useState(0);
  const [target, select] = useState<Row>();
  const [saving, save] = useState(false);
  const [failure, warn] = useState('');
  function filter(next: number, s = status) {
    update({ ...(s ? { status: s } : {}), page: String(next) }, { replace: true });
  }
  useEffect(() => {
    const controller = new AbortController();
    setResult(undefined);
    report('');
    void api
      .get<Page>('/admin/users', { params: { email, status, page }, signal: controller.signal })
      .then((r) => {
        if (!controller.signal.aborted) setResult(r.data);
      })
      .catch((e) => {
        if (!controller.signal.aborted) report(describeError(e));
      });
    return () => controller.abort();
  }, [email, page, status, version]);
  const lock = target?.status === 'ACTIVE';
  async function change() {
    if (!target || saving) return;
    save(true);
    try {
      await api.patch('/admin/users/' + target.id + '/status', {
        status: lock ? 'LOCKED' : 'ACTIVE',
      });
      select(undefined);
      if (page > 1 && status && result?.data.length === 1) filter(page - 1);
      else reload((v) => v + 1);
    } catch (e) {
      warn(describeError(e));
    } finally {
      save(false);
    }
  }
  return (
    <>
      <h1>Quản lý người dùng</h1>
      <div className="filters">
        <Input.Search
          allowClear
          aria-label="Tìm theo email"
          placeholder="Tìm theo email"
          onSearch={(value) => {
            search(value.trim());
            filter(1);
          }}
        />
        <Select
          aria-label="Trạng thái"
          value={status ?? ''}
          onChange={(s) => filter(1, s)}
          options={[
            { value: '', label: 'Tất cả trạng thái' },
            { value: 'ACTIVE', label: 'Hoạt động' },
            { value: 'LOCKED', label: 'Đã khóa' },
          ]}
        />
      </div>
      {error ? (
        <Alert
          type="error"
          message={error}
          action={<Button onClick={() => reload((v) => v + 1)}>Thử lại</Button>}
        />
      ) : (
        <Table<Row>
          loading={!result}
          rowKey="id"
          dataSource={result?.data ?? []}
          locale={{ emptyText: 'Không tìm thấy người dùng.' }}
          pagination={{
            current: page,
            total: result?.meta.totalItems,
            pageSize: 10,
            showSizeChanger: false,
            onChange: (p) => filter(p),
          }}
          columns={[
            {
              title: 'Email',
              dataIndex: 'email',
              render: (value: string) => <span className="email">{value}</span>,
            },
            {
              title: 'Ngày đăng ký',
              render: (_, r) =>
                new Date(r.createdAt).toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
            },
            {
              title: 'Trạng thái',
              render: (_, r) =>
                r.status === 'ACTIVE' ? <Tag color="green">Hoạt động</Tag> : <Tag>Đã khóa</Tag>,
            },
            {
              title: 'Thao tác',
              render: (_, r) => (
                <Button
                  danger={r.status === 'ACTIVE'}
                  onClick={() => {
                    select(r);
                    warn('');
                  }}
                >
                  {r.status === 'ACTIVE' ? 'Khóa' : 'Mở khóa'}
                </Button>
              ),
            },
          ]}
        />
      )}
      <Modal
        open={!!target}
        title={lock ? 'Khóa tài khoản' : 'Mở khóa tài khoản'}
        okText={lock ? 'Khóa' : 'Mở khóa'}
        okButtonProps={{ danger: lock }}
        cancelText="Hủy"
        confirmLoading={saving}
        onOk={() => void change()}
        onCancel={() => {
          if (!saving) select(undefined);
        }}
      >
        <p className="email">{target?.email}</p>
        {failure && <Alert type="error" message={failure} />}
      </Modal>
    </>
  );
}
