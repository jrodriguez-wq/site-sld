import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SITE_IMAGES } from "@/config/site-images";

const steps = [
  {
    title: "Foundation",
    text: "We clear and grade the lot, then pour a reinforced concrete slab.",
    image: "/constructions/casas/Casas2.webp",
    alt: "Crew finishing a freshly poured concrete slab",
  },
  {
    title: "Block walls and roof",
    text: "Exterior walls go up in concrete block. Trusses and roof decking follow.",
    image: "/constructions/casas/Casas4.webp",
    alt: "Concrete block house with a worker on the roof",
  },
  {
    title: "Interior",
    text: "Framing sets out the rooms before wiring, plumbing and drywall.",
    image: "/constructions/casas/Casas5.webp",
    alt: "Wood framing and roof trusses inside a block house",
  },
  {
    title: "Finished home",
    text: "Impact-resistant windows, finishes and landscaping, ready to walk through.",
    image: SITE_IMAGES.elevation,
    alt: "Finished white single-story home with a two-car garage",
  },
];

export function BuildSteps() {
  return (
    <section className="bg-[#090040] py-14 sm:py-20" aria-labelledby="build-heading">
      <Container>
        <SectionHeading
          id="build-heading"
          tone="dark"
          title="From bare lot to front door"
          description="We develop the land and build the house, so one company answers for both. These photos are from our own job sites."
        />
        <ol className="mt-8 grid gap-x-6 gap-y-8 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="grid grid-cols-[7.5rem_1fr] items-center gap-4 sm:block"
            >
              <div className="relative aspect-square overflow-hidden rounded-xl bg-white/10 sm:aspect-[4/3]">
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(max-width: 639px) 120px, (max-width: 1023px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="sm:mt-4">
                <h3 className="text-lg font-semibold text-white">
                  <span className="mr-2 font-numeric text-[#D4AF37]">{index + 1}</span>
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-white/75">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
