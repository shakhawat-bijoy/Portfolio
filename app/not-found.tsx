import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Shakhawat Bijoy",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black-100 px-5 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-purple">
        404
      </p>
      <h1 className="mt-3 text-3xl font-bold text-white md:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-white/70">
        The page you are looking for does not exist or may have moved.
      </p>
      <Link
        href="/"
        className="glass-surface glass-surface-hover mt-8 rounded-full px-6 py-3 text-sm font-medium text-white hover:text-orange-200"
      >
        Back to home
      </Link>
    </main>
  );
}
