import { ImageResponseDto } from '@/src/dto/ImageResponseDto';

export type GalleryProps = {
  images: ImageResponseDto[];
  columns?: 2 | 3 | 4;
};

export interface GalleryItemProps {
  image: ImageResponseDto;
}
