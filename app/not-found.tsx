import Link from "next/link";
import { Container } from "@/components/ui/container";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <h1
        className="text-4xl font-semibold text-[#090040]"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        We can&apos;t find that page
      </h1>
      <p className="mt-4 max-w-lg text-lg text-slate-700">
        The link may be old. Our floor plans and contact details are one tap away.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/models"
          className="inline-flex min-h-12 items-center rounded-lg bg-[#090040] px-6 font-semibold text-white hover:bg-[#2d2c55]"
        >
          See floor plans
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-12 items-center rounded-lg border border-[#090040] px-6 font-semibold text-[#090040] hover:bg-[#090040]/5"
        >
          Contact us
        </Link>
      </div>
    </Container>
  );
}
