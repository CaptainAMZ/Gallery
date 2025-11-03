import { cn } from '@/src/utils/cn';
import GalleryItem from './GalleryItem';
import { GalleryProps } from './Gallery.types';

const Gallery: React.FC<GalleryProps> = (Props) => {
  const { images, columns = 3 } = Props;

  const grid = cn(
    'grid gap-4 auto-rows-[8px]',
    'grid-cols-2',
    columns === 2 && 'md:grid-cols-2',
    columns === 3 && 'md:grid-cols-3',
    columns === 4 && 'md:grid-cols-4',
    'max-[480px]:grid-cols-1',
  );

  return (
    <div className={grid}>
      {images.map((img, i) => {
        const colCount = columns === 2 ? 2 : columns === 3 ? 3 : 4;
        const approxContainer = 1400;
        const colWidth = (approxContainer - 3 * 16) / colCount;
        const heightPx = colWidth * (img.height / img.width);
        const rowSpan = Math.max(1, Math.ceil(heightPx / 8));

        return (
          <div
            key={img.id}
            style={{
              gridRowEnd: `span ${rowSpan}`,
              animationDelay: `${i * 40}ms`,
            }}
            className="animate-fadeUp"
          >
            <GalleryItem image={img} />
          </div>
        );
      })}
    </div>
  );
};

export default Gallery;
