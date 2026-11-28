import Link from "next/link";
import {
  Sliders,
  ListVideo,
  Music,
  Layers,
  Monitor,
  PackageCheck,
  ArrowRight,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { QualityExplorer } from "@/components/ui/QualityExplorer";
import { FEATURES, type FeatureItem } from "@/lib/data";

const ICONS: Record<FeatureItem["iconName"], typeof Sliders> = {
  Sliders,
  ListVideo,
  Music,
  Layers,
  Monitor,
  PackageCheck,
};

interface FeaturesSectionProps {
  showDetails?: boolean;
  showMoreLink?: boolean;
}

export function FeaturesSection({
  showDetails = false,
  showMoreLink = true,
}: FeaturesSectionProps) {
  if (showDetails) {
    return (
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, index) => {
              const Icon = ICONS[feature.iconName];
              return (
                <Reveal key={feature.id} delayMs={index * 45}>
                  <div className="glass-surface glass-surface-hover flex h-full flex-col rounded-[14px] p-6">
                    <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#191D27] text-[#9298A5]">
                      <Icon strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h2 className="text-base font-medium text-[#F5F5F5]">
                      {feature.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#9298A5]">
                      {feature.summary}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4 text-xs text-[#9298A5]">
                      {feature.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#648BFF]"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    );
  }

  const primaryFeatures = FEATURES.slice(0, 2);
  const secondaryFeatures = FEATURES.slice(2);

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-medium tracking-[-0.02em] text-[#F5F5F5] sm:text-3xl">
                Built for practical desktop downloads
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9298A5] sm:text-base">
                Focused tools for single videos, playlists, and audio extraction without command-line friction.
              </p>
            </div>
            {showMoreLink && (
              <Link
                href="/features/"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#648BFF] transition-opacity hover:opacity-80"
              >
                <span>All feature details</span>
                <ArrowRight strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </Reveal>

        {/* Top tier: two featured glass panels */}
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {primaryFeatures.map((feature, index) => {
            const Icon = ICONS[feature.iconName];
            return (
              <Reveal key={feature.id} delayMs={index * 60}>
                <div className="glass-surface glass-surface-hover flex h-full flex-col justify-between rounded-[14px] p-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] border border-white/[0.08] bg-[#191D27] text-[#9298A5]">
                        <Icon strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-medium text-[#F5F5F5]">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#9298A5]">
                      {feature.summary}
                    </p>
                  </div>

                  {index === 0 ? (
                    <QualityExplorer />
                  ) : (
                    <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-4 text-xs">
                      <div className="rounded-[10px] border border-white/[0.06] bg-[#191D27]/75 px-3 py-2.5">
                        <span className="block font-mono text-[11px] text-[#687080]">
                          Inspect
                        </span>
                        <span className="mt-0.5 block font-medium text-[#F5F5F5]">
                          Titles &amp; length
                        </span>
                      </div>
                      <div className="rounded-[10px] border border-white/[0.06] bg-[#191D27]/75 px-3 py-2.5">
                        <span className="block font-mono text-[11px] text-[#687080]">
                          Filter
                        </span>
                        <span className="mt-0.5 block font-medium text-[#F5F5F5]">
                          Keyword search
                        </span>
                      </div>
                      <div className="rounded-[10px] border border-white/[0.06] bg-[#191D27]/75 px-3 py-2.5">
                        <span className="block font-mono text-[11px] text-[#687080]">
                          Select
                        </span>
                        <span className="mt-0.5 block font-medium text-[#F5F5F5]">
                          One or all
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Second tier: clean 4-column glass grid (zero border bugs across breakpoints) */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {secondaryFeatures.map((feature, index) => {
            const Icon = ICONS[feature.iconName];
            return (
              <Reveal key={feature.id} delayMs={80 + index * 45}>
                <div className="glass-surface glass-surface-hover flex h-full flex-col rounded-[14px] p-5">
                  <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-[9px] border border-white/[0.08] bg-[#191D27] text-[#9298A5]">
                    <Icon strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-medium text-[#F5F5F5]">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9298A5]">
                    {feature.summary}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
