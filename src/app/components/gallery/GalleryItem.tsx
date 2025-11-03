'use client';

import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/src/utils/cn';
import { galleryItemVariants } from './gallery.config';
import { GalleryItemProps } from './Gallery.types';

const GalleryItem: React.FC<GalleryItemProps> = (Props) => {
  const { image } = Props;
  return (
    <Link
      href={`/gallery/${image.id}`}
      prefetch
      className={cn(
        'group relative block h-full w-full overflow-hidden rounded-lg',
        galleryItemVariants({ hover: 'zoom', shape: 'rounded' }),
      )}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(max-width: 768px) 50vw, 33vw"
        placeholder={image.blurDataURL ? 'blur' : undefined}
        blurDataURL={image.blurDataURL}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/30 dark:group-hover:bg-black/50" />
    </Link>
  );
};

export default GalleryItem;
