import { BASE_URL } from '../configs/API_ROUTES';
import { statusHandlers } from './statusHandlers';

export async function fetcher<T>(options?: RequestInit): Promise<T> {
  const res = await fetch(BASE_URL, options);
  const handler = statusHandlers[res.status] || statusHandlers.default;
  if (!handler) throw new Error(`No handler for status ${res.status}`);
  const data = (await res.json()) as T;
  return data;
}
