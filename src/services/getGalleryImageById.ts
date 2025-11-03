import { FALLBACK_IMAGES } from '../constants/FallbackImages';
import { ImageResponseDto } from '../dto/ImageResponseDto';
import { getGalleryImages } from './getGalleryImages';

export async function getGalleryImageById(
  id: string,
): Promise<ImageResponseDto | null> {
  try {
    const images = await getGalleryImages();
    const found = images.find((img) => String(img.id) === id);
    if (found) return found;
  } catch (error) {
    console.warn('API failed, using fallback:', error);
  }

  const fallback = FALLBACK_IMAGES.find((img) => String(img.id) === id);
  if (fallback) return fallback;

  return FALLBACK_IMAGES[0] ?? null;
}
