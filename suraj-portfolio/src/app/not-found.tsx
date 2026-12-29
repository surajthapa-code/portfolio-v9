import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center pt-24">
      <span className="text-xs font-mono text-neutral-500">404</span>
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-black mt-2">
        Page not found.
      </h1>
      <p className="text-sm text-neutral-600 mt-3 max-w-sm">
        The route you requested doesn&apos;t exist. Head back to the home page.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center bg-black text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-neutral-800 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
