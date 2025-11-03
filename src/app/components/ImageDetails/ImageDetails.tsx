import Image from 'next/image';
import { ImageDetailsProps } from './ImageDetails.types';
import { getGalleryImageById } from '@/src/services/getGalleryImageById';

const ImageDetails: React.FC<ImageDetailsProps> = async (props) => {
  const { id } = props;
  const image = await getGalleryImageById(id);
  if (!image) return null;

  return (
    <>
      <div className="relative h-64 w-full overflow-hidden bg-gray-100 md:h-full">
        <Image
          preload
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority
        />
      </div>

      <div className="bg-surface flex flex-col justify-center p-6 md:p-10">
        <h1 className="text-main text-2xl leading-tight font-bold md:text-3xl">
          {image.title ?? 'Untitled'}
        </h1>

        {image.description && (
          <p className="text-muted mt-4 text-base leading-relaxed md:text-lg">
            {image.description}
          </p>
        )}

        {(image.tags ?? []).length > 0 && (
          <div className="mt-8">
            <h2 className="text-muted mb-3 text-sm font-semibold tracking-wider uppercase">
              Tags
            </h2>
            <div className="flex flex-wrap gap-2">
              {(image.tags ?? []).map((tag) => (
                <span
                  key={tag}
                  className="bg-primary/10 text-primary ring-primary/20 hover:bg-primary/20 rounded-full px-4 py-1.5 text-xs font-medium ring-1 transition"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ImageDetails;
