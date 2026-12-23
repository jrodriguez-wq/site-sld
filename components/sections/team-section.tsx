"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, Building2, Briefcase, Home, Store } from "lucide-react";
import { Container } from "@/components/ui/container";

const TeamSection = () => {
  return (
    <section
      className="relative overflow-hidden bg-linear-to-br from-[#090040] via-[#2d2c55] to-[#090040] py-14 sm:py-20 md:py-20 lg:py-24 xl:py-28 scroll-mt-20 sm:scroll-mt-24"
      aria-labelledby="team-heading"
    >
      <div className="absolute inset-0 opacity-[0.04]" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
        <div className="mx-auto max-w-3xl text-center mb-10 sm:mb-12 md:mb-14">
          <h2
            id="team-heading"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] font-semibold tracking-tight text-white mb-2 sm:mb-4 px-1 leading-[1.2]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            The people you will deal with
          </h2>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto leading-relaxed px-1">
            Michael and Nader run the company day to day, and the phone numbers on this site are theirs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 max-w-4xl mx-auto">
          {/* CEO - Michael J. Newell */}
          <article className="group relative flex flex-col bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-2xl overflow-hidden border border-white/20 hover:border-white/40 transition-all duration-300 hover:shadow-xl hover:shadow-black/20 hover:-translate-y-0.5 active:scale-[0.99]">
            <div className="relative h-56 sm:h-64 md:h-72 overflow-hidden">
              <Image
                src="/recurses/ceo-michael.webp"
                alt="Michael J. Newell, CEO & Founder"
                fill
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#090040]/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 md:p-6">
                <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                  <Award className="h-4 w-4 sm:h-5 sm:w-5 text-white/90 shrink-0" aria-hidden />
                  <span className="text-[10px] sm:text-xs font-semibold text-white/90 uppercase tracking-wider">
                    CEO & Founder
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-0.5 sm:mb-1">
                  Michael J. Newell
                </h3>
                <p className="text-xs sm:text-sm text-white/80">Standard Land Development</p>
              </div>
            </div>
            <div className="p-4 sm:p-5 md:p-6">
              <p className="text-white/90 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
                Founded SLD in 2016 to build affordable homes in Southwest Florida.
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-white/70 text-[11px] sm:text-xs">
                <span className="flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden />
                  17 years in real estate
                </span>
                <span className="flex items-center gap-1.5">
                  <Home className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden />
                  2,877 homes
                </span>
                <span className="flex items-center gap-1.5">
                  <Store className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden />
                  1.3M sq ft commercial
                </span>
              </div>
            </div>
          </article>

          {/* COO */}
          <article className="group relative flex flex-col bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-2xl overflow-hidden border border-white/20 hover:border-white/40 transition-all duration-300 hover:shadow-xl hover:shadow-black/20 hover:-translate-y-0.5 active:scale-[0.99]">
            <div className="relative h-56 sm:h-64 md:h-72 overflow-hidden">
              <Image
                src="/recurses/coo.webp"
                alt="Nader Hack - Chief Operating Officer"
                fill
                className="object-cover object-[center_25%]"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#090040]/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 md:p-6">
                <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                  <Briefcase className="h-4 w-4 sm:h-5 sm:w-5 text-white/90 shrink-0" aria-hidden />
                  <span className="text-[10px] sm:text-xs font-semibold text-white/90 uppercase tracking-wider">
                    COO
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-0.5 sm:mb-1">
                  Nader Hack
                </h3>
                <p className="text-xs sm:text-sm text-white/80">Standard Land Development</p>
              </div>
            </div>
            <div className="p-4 sm:p-5 md:p-6">
              <p className="text-white/90 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
                Leads day-to-day operations across our projects.
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-white/70 text-[11px] sm:text-xs">
                <span className="flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden />
                  41 years in the mortgage industry
                </span>
              </div>
            </div>
          </article>
        </div>
        </motion.div>
      </Container>
    </section>
  );
};

export { TeamSection };
