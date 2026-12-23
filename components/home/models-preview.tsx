import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ModelTile } from "@/components/models/model-tile";
import { LOWEST_PRICE, MODEL_CATALOG } from "@/lib/models/catalog";

const PREVIEW_COUNT = 6;

/** Swipeable row on phones, grid from tablet up. */
export function ModelsPreview() {
  return (
    <section className="bg-white py-14 sm:py-20" aria-labelledby="models-heading">
      <Container>
        <SectionHeading
          id="models-heading"
          title="Pick a floor plan"
          description={`Seven plans from ${LOWEST_PRICE}, with 3 or 4 bedrooms. Prices are for the finished home and vary by community.`}
        />
        <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 min-[480px]:-mx-6 min-[480px]:scroll-px-6 min-[480px]:px-6 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {MODEL_CATALOG.slice(0, PREVIEW_COUNT).map((model) => (
            <li key={model.key} className="w-[82%] shrink-0 snap-start sm:w-auto">
              <ModelTile
                model={model}
                sizes="(max-width: 639px) 82vw, (max-width: 1023px) 50vw, 33vw"
              />
            </li>
          ))}
        </ul>
        <Link
          href="/models"
          className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-[#090040] underline-offset-4 hover:underline sm:mt-8"
        >
          Compare all seven floor plans
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Container>
    </section>
  );
}
