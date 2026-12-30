import { expect, test } from 'vitest';
import { describeStatus } from '../src/services/status';

test('distinguishes offline services', () => {
  expect(describeStatus(null)).toBe('Không kết nối được API');
  expect(describeStatus({ api: 'ok', ai: 'unavailable' })).toBe('Dịch vụ AI chưa sẵn sàng');
  expect(describeStatus({ api: 'ok', ai: 'ok' })).toBe('API và dịch vụ AI đang hoạt động');
});
