import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { FAQ_ITEMS } from "@/lib/data";

interface FaqSectionProps {
  showStandaloneLink?: boolean;
}

export function FaqSection({ showStandaloneLink = true }: FaqSectionProps) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-medium tracking-[-0.02em] text-[#F5F5F5] sm:text-3xl">
                Frequently asked questions
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9298A5] sm:text-base">
                Common questions about installation, SmartScreen, dependencies, and updates.
              </p>
            </div>
            {showStandaloneLink && (
              <Link
                href="/faq/"
                className="text-sm font-medium text-[#648BFF] transition-opacity hover:opacity-80"
              >
                Open FAQ page &rarr;
              </Link>
            )}
          </div>
        </Reveal>

        <Reveal delayMs={70}>
          <div className="mt-8">
            <Accordion items={FAQ_ITEMS} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
