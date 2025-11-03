import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getGalleryImages } from '@/src/services/getGalleryImages';
import { ImageResponseDto } from '@/src/dto/ImageResponseDto';
import { FALLBACK_IMAGES } from '@/src/constants/FallbackImages';
import { getGalleryImageById } from '@/src/services/getGalleryImageById';

export const revalidate = 3600;

export async function generateStaticParams() {
  let images: ImageResponseDto[] = [];

  try {
    images = await getGalleryImages();
  } catch {
    console.warn('Failed to fetch images for static params, using fallbacks');
    images = FALLBACK_IMAGES;
  }

  return images.map((img) => ({ id: String(img.id) }));
}

export default async function ImagePage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  const image = await getGalleryImageById(id);
  if (!image) notFound();

  return (
    <main className="bg-bg min-h-screen py-8 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Link
          href="/gallery"
          className="text-muted hover:text-main mb-8 inline-flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Gallery
        </Link>

        <article className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
          <div className="relative h-96 w-full overflow-hidden rounded-2xl bg-gray-100 shadow-lg md:aspect-[3/2] md:h-full lg:aspect-[4/3]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="bg-surface shadow-card flex h-full flex-col justify-center rounded-2xl p-6 md:p-10">
            <h1 className="text-main text-3xl leading-tight font-bold md:text-4xl">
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
        </article>
      </div>
    </main>
  );
}
