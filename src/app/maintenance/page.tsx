import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Website Under Maintenance | IFE",
  description:
    "We're currently making improvements to provide you with a better experience.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MaintenancePage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050505] px-6 py-16 text-center text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,106,0.12),transparent_55%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center border border-white/10 bg-[#0b0b0b]/90 px-6 py-12 shadow-2xl sm:px-10 sm:py-14">
        <Image
          src="/logo/ife-logo.png"
          alt="IFE Logo"
          width={140}
          height={48}
          priority
          className="mb-8 h-auto w-32 object-contain sm:w-36"
        />

        <span className="inline-flex items-center gap-2 border border-[#D4AF6A]/40 bg-[#D4AF6A]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#D4AF6A]">
          Scheduled Maintenance
        </span>

        <h1 className="mt-6 font-[var(--font-display)] text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Website Under Maintenance
        </h1>

        <p className="mt-4 text-sm leading-7 text-white/75 sm:text-base">
          We&apos;re currently making improvements to provide you with a better
          experience.
        </p>

        <p className="mt-2 text-sm leading-7 text-white/55">
          We&apos;ll be back shortly. Thank you for your patience.
        </p>

        <div className="mt-8 h-px w-24 bg-gradient-to-r from-transparent via-[#D4AF6A]/60 to-transparent" />
      </div>
    </main>
  );
}

