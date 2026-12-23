import Link from "next/link";
import { Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { CONTACT_INFO } from "@/config/contact";

interface ContactCtaProps {
  title?: string;
  description?: string;
}

export function ContactCta({
  title = "Come see a home in person",
  description = `Book a time online or call us directly. Our office is at ${CONTACT_INFO.address.full}.`,
}: ContactCtaProps) {
  return (
    <section className="bg-[#090040] py-14 sm:py-20" aria-labelledby="cta-heading">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <SectionHeading id="cta-heading" tone="dark" title={title} description={description} />
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:shrink-0">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#D4AF37] px-6 font-semibold text-[#090040] hover:bg-[#e4c04a]"
            >
              Schedule a visit
            </Link>
            {CONTACT_INFO.contacts.map((contact) => (
              <a
                key={contact.name}
                href={contact.href}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/40 px-5 font-semibold text-white hover:border-[#D4AF37]"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {contact.name} {contact.display}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
