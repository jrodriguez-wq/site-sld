import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { COMMUNITY_NAMES, MODEL_CATALOG } from "@/lib/models/catalog";
import type { Community } from "@/types/model";

const DETAILS: Record<Community, { county: string; text: string }> = {
  labelle: {
    county: "Hendry County",
    text: "A small city on the Caloosahatchee River, and home to our office. Stop by to talk through plans and lots.",
  },
  "lehigh-acres": {
    county: "Lee County",
    text: "East of Fort Myers. This is where we offer our largest plans, the Viana and the Louisiana, along with the Duplex.",
  },
};

/** Plans and prices per community, read straight from the price list. */
export function Communities({ headingId = "communities-heading" }: { headingId?: string }) {
  return (
    <section className="bg-slate-50 py-14 sm:py-20" aria-labelledby={headingId}>
      <Container>
        <SectionHeading
          id={headingId}
          title="Two communities, one builder"
          description="Compare what we build in each place and what it costs."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {(Object.keys(COMMUNITY_NAMES) as Community[]).map((community) => {
            const plans = MODEL_CATALOG.flatMap((model) => {
              const match = model.prices.find((item) => item.community === community);
              return match ? [{ ...model, price: match.price }] : [];
            });
            return (
              <article
                key={community}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 sm:p-8"
              >
                <h3
                  className="text-2xl font-semibold text-[#090040]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {COMMUNITY_NAMES[community]}, Florida
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  {DETAILS[community].county}
                </p>
                <p className="mt-3 leading-relaxed text-slate-700">
                  {DETAILS[community].text}
                </p>
                <ul className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
                  {plans.map((plan) => (
                    <li key={plan.key}>
                      <Link
                        href={`/models/${plan.key}`}
                        className="flex min-h-12 items-center justify-between gap-4 py-2 text-[#090040] hover:underline"
                      >
                        <span>
                          <span className="font-semibold">{plan.name}</span>
                          <span className="ml-2 font-numeric text-sm text-slate-600">
                            {plan.bedrooms} bed, {plan.sqft} sq ft
                          </span>
                        </span>
                        <span className="font-numeric font-semibold">{plan.price}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <Link
          href="/contact"
          className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-[#090040] underline-offset-4 hover:underline"
        >
          Ask which lots are available
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Container>
    </section>
  );
}
