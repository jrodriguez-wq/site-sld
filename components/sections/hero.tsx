"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SITE_IMAGES } from "@/config/site-images";

interface HeroProps {
  lowestPrice: string;
}

const FACTS = [
  { value: "2,877", label: "Homes delivered" },
  { value: "2016", label: "Building since" },
];

/**
 * The photo paints first and stays as the background. The video only loads on
 * wider screens, and never when the visitor asked for less motion or less data.
 */
export function Hero({ lowestPrice }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    const canPlay =
      window.matchMedia("(min-width: 768px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !connection?.saveData;
    if (!video || !canPlay) return;

    video.src = "/SLD-video1.mp4";
    // Autoplay can be refused by the browser; the photo underneath stays visible.
    video.play().catch(() => video.removeAttribute("src"));
  }, []);

  return (
    <section
      className="relative flex min-h-[calc(100svh-var(--site-header-h))] flex-col overflow-hidden bg-[#090040] md:min-h-[min(44rem,calc(100svh-var(--site-header-h)))]"
      aria-labelledby="hero-heading"
    >
      <Image
        src={SITE_IMAGES.homeHero}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 hidden h-full w-full object-cover md:block"
      />
      <div
        className="absolute inset-0 bg-linear-to-t from-[#090040] via-[#090040]/65 to-[#090040]/30"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-8 pt-24 sm:px-8 lg:px-10 lg:pb-12">
        <h1
          id="hero-heading"
          className="max-w-3xl text-balance text-[clamp(2.25rem,7vw,4rem)] font-semibold leading-[1.08] tracking-tight text-white"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          New homes in LaBelle and Lehigh Acres, Florida
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
          Standard Land Development develops the land and builds the house. Concrete block
          homes from {lowestPrice}.
        </p>
        <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row">
          <Link
            href="/models"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 font-semibold text-[#090040] hover:bg-[#e4c04a]"
          >
            See floor plans
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/50 bg-[#090040]/40 px-6 font-semibold text-white hover:border-[#D4AF37]"
          >
            Schedule a visit
          </Link>
        </div>
        <dl className="mt-8 flex gap-10 border-t border-white/20 pt-5">
          {FACTS.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse">
              <dt className="text-sm text-white/80">{fact.label}</dt>
              <dd className="font-numeric text-2xl font-semibold text-white sm:text-3xl">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
