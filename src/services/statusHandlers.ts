import { FALLBACK_IMAGES } from '../constants/FallbackImages';
import { ImageResponseDto } from '../dto/ImageResponseDto';

type StatusHandler<T> = (res: Response) => Promise<T>;

interface StatusStrategy<T> {
  [status: number]: StatusHandler<T>;
  default?: StatusHandler<T>;
}

export const statusHandlers: StatusStrategy<ImageResponseDto[]> = {
  200: async (res) => (await res.json()) as ImageResponseDto[],
  404: async () => FALLBACK_IMAGES as unknown as ImageResponseDto[],
  429: async () => {
    console.warn('[fetcher] Rate limit hit, retry later');
    throw new Error('429 Too Many Requests');
  },
  500: async () => FALLBACK_IMAGES as unknown as ImageResponseDto[],
  default: async () => FALLBACK_IMAGES as unknown as ImageResponseDto[],
};
