import { getGalleryImages } from '@/src/services/getGalleryImages';
import Gallery from '../components/gallery';

export const revalidate = 3600;

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <main className="bg-bg min-h-screen py-8">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-main mb-8 text-3xl font-bold">Gallery</h1>
        <Gallery images={images} columns={4} />
      </div>
    </main>
  );
}
