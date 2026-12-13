import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="portfolio">
      <p className="text-sm font-medium text-muted sm:text-base">404</p>
      <h1 className="mt-4 max-w-[790px] text-balance text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.05em]">
        This page doesn’t exist.
      </h1>
      <p className="mt-4 max-w-[680px] text-pretty leading-relaxed text-muted sm:text-lg">
        The link may be old, or the address may have a typo.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-medium text-accent-foreground hover:bg-accent-hover"
      >
        <ArrowLeft className="size-4" /> Back to the home page
      </Link>
    </main>
  );
}
