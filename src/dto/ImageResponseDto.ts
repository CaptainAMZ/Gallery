export interface ImageResponseDto {
  id: string;
  src: string;
  fullSrc: string;
  alt: string;
  title?: string;
  description?: string;
  tags?: string[];
  blurDataURL: string;
  width: number;
  height: number;
}
