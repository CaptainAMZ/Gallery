import { FALLBACK_IMAGES } from '@/src/constants/FallbackImages';
import { ImageResponseDto } from '@/src/dto/ImageResponseDto';
import { fetcher } from '@/src/services/fetcher';

export async function getGalleryImages(): Promise<ImageResponseDto[]> {
  try {
    const response = await fetcher<ImageResponseDto[]>({
      next: { revalidate: 3600 },
    });
    return response;
  } catch (err) {
    console.error('[getGalleryImages] fetch failed', err);
    return FALLBACK_IMAGES;
  }
}
