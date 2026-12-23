import { MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { CONTACT_INFO } from "@/config/contact";
import { MAIN_OFFICE, getDirectionsUrl } from "@/data/offices";
import { LocationsMap } from "./locations-map";

const linkClass =
  "inline-flex min-h-12 items-center gap-3 font-semibold text-[#090040] underline-offset-4 hover:underline";

export function OfficeVisit() {
  return (
    <section className="bg-white py-14 sm:py-20" aria-labelledby="office-heading">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-12">
          <div>
            <SectionHeading
              id="office-heading"
              title="Visit us in LaBelle"
              description="Call before you come so someone is free to walk you through a home."
            />
            <div className="mt-6 flex flex-col items-start">
              <a
                href={getDirectionsUrl(MAIN_OFFICE.address, MAIN_OFFICE.city)}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                <MapPin className="h-5 w-5 shrink-0" aria-hidden />
                {CONTACT_INFO.address.full}
              </a>
              {CONTACT_INFO.contacts.map((contact) => (
                <a key={contact.name} href={contact.href} className={linkClass}>
                  <Phone className="h-5 w-5 shrink-0" aria-hidden />
                  {contact.name} {contact.display}
                </a>
              ))}
            </div>
          </div>
          <LocationsMap />
        </div>
      </Container>
    </section>
  );
}
