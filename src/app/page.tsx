import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="bg-bg text-main flex min-h-screen flex-col items-center justify-center px-6">
      <div className="animate-fadeUp space-y-8 text-center">
        <h1 className="font-heading text-4xl font-bold md:text-5xl">
          Welcome to the <span className="text-primary">Hiking Gallery</span>
        </h1>

        <p className="text-muted mx-auto max-w-xl">
          Discover breathtaking hiking destinations and moments — built with
          Next.js, Tailwind, and pure creativity.
        </p>

        <Link
          href="/gallery"
          className="btn btn-primary focus-ring transition-default"
        >
          Explore Gallery
        </Link>
      </div>
    </main>
  );
}
