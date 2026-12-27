import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you're looking for is currently unavailable.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MaintenancePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 py-16 text-center text-white">
      <div className="mx-auto max-w-md">
        <h1 className="font-[var(--font-display)] text-7xl font-bold tracking-tight text-white sm:text-8xl">
          404
        </h1>
        <h2 className="mt-4 text-xl font-medium tracking-wide text-white sm:text-2xl">
          Page Not Found
        </h2>
        <p className="mt-3 text-sm leading-6 text-white/65 sm:text-base">
          The page you&apos;re looking for is currently unavailable.
        </p>
      </div>
    </main>
  );
}
