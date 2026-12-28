import axios from 'axios';

export type Health = { api: 'ok'; ai: 'ok' | 'unavailable' };

export async function checkHealth(): Promise<Health | null> {
  try {
    const { data } = await axios.get<Health>('/api/health', { timeout: 5000 });
    return data?.api === 'ok' ? data : null;
  } catch {
    return null;
  }
}

export function describeStatus(data: Health | null) {
  if (!data) return 'Không kết nối được API';
  return data.ai === 'ok' ? 'API và dịch vụ AI đang hoạt động' : 'Dịch vụ AI chưa sẵn sàng';
}
