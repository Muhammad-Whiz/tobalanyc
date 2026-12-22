import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-cream text-charcoal px-4">
      <h1 className="font-serif text-6xl sm:text-8xl text-navy mb-4">404</h1>
      <p className="text-lg text-charcoal/70 mb-8 text-center">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="bg-terracotta hover:bg-terracotta/90 text-ivory rounded-xl px-8 py-3 font-semibold transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
