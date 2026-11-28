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
import { FEATURES, type FeatureItem } from "@/lib/data";

const ICONS: Record<FeatureItem["iconName"], typeof Sliders> = {
  Sliders,
  ListVideo,
  Music,
  Layers,
  Monitor,
  PackageCheck,
};

const QUALITY_PRESETS = ["4320p 8K", "2160p 4K", "1440p 2K", "1080p", "720p", "Best"];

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
      <section className="border-b border-white/[0.08] py-16 sm:py-20">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = ICONS[feature.iconName];
              return (
                <div
                  key={feature.id}
                  className="flex flex-col rounded-[12px] border border-white/[0.08] bg-[#141720] p-6"
                >
                  <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-white/[0.08] bg-[#191D27] text-[#9298A5]">
                    <Icon strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h2 className="text-base font-medium text-[#F5F5F5]">
                    {feature.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#9298A5]">
                    {feature.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-4 text-xs text-[#9298A5]">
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
    <section className="border-b border-white/[0.08] py-16 sm:py-20">
      <Container>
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

        {/* Top tier: two primary capabilities */}
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {primaryFeatures.map((feature, index) => {
            const Icon = ICONS[feature.iconName];
            return (
              <div
                key={feature.id}
                className="flex flex-col justify-between rounded-[12px] border border-white/[0.08] bg-[#141720] p-6"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <Icon
                      strokeWidth={1.5}
                      className="h-4 w-4 text-[#9298A5]"
                      aria-hidden="true"
                    />
                    <h3 className="text-base font-medium text-[#F5F5F5]">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9298A5]">
                    {feature.summary}
                  </p>
                </div>

                {index === 0 ? (
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                    {QUALITY_PRESETS.map((preset) => (
                      <span
                        key={preset}
                        className={`rounded-[6px] border px-2 py-1 font-mono text-xs tabular-nums ${
                          preset === "4320p 8K"
                            ? "border-[#648BFF]/30 bg-[#648BFF]/10 text-[#F5F5F5]"
                            : "border-white/[0.08] bg-[#191D27] text-[#9298A5]"
                        }`}
                      >
                        {preset}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-4 text-xs">
                    <div className="rounded-[8px] border border-white/[0.06] bg-[#191D27] px-3 py-2">
                      <span className="block font-mono text-[11px] text-[#687080]">Inspect</span>
                      <span className="mt-0.5 block font-medium text-[#F5F5F5]">Titles &amp; length</span>
                    </div>
                    <div className="rounded-[8px] border border-white/[0.06] bg-[#191D27] px-3 py-2">
                      <span className="block font-mono text-[11px] text-[#687080]">Filter</span>
                      <span className="mt-0.5 block font-medium text-[#F5F5F5]">Keyword search</span>
                    </div>
                    <div className="rounded-[8px] border border-white/[0.06] bg-[#191D27] px-3 py-2">
                      <span className="block font-mono text-[11px] text-[#687080]">Select</span>
                      <span className="mt-0.5 block font-medium text-[#F5F5F5]">One or all</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Second tier: 4-column hairline specification strip */}
        <div className="mt-4 grid divide-y divide-white/[0.08] rounded-[12px] border border-white/[0.08] bg-[#141720] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {secondaryFeatures.map((feature) => {
            const Icon = ICONS[feature.iconName];
            return (
              <div key={feature.id} className="p-5 sm:border-b lg:border-b-0 border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <Icon
                    strokeWidth={1.5}
                    className="h-4 w-4 shrink-0 text-[#9298A5]"
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-medium text-[#F5F5F5]">
                    {feature.title}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#9298A5]">
                  {feature.summary}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
