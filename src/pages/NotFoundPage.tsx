import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <Link to="/" className="mt-6 inline-block text-brand-700 underline">
        Go to the home page
      </Link>
    </section>
  );
}
