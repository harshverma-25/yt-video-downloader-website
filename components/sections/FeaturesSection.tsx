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

interface FeaturesSectionProps {
  showDetails?: boolean;
  showMoreLink?: boolean;
}

export function FeaturesSection({
  showDetails = false,
  showMoreLink = true,
}: FeaturesSectionProps) {
  return (
    <section className="border-b border-white/[0.08] py-16 sm:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-3xl">
              Built for practical desktop downloads
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9298A5] sm:text-base">
              A focused set of tools for single videos, playlists, and audio extraction—without command-line friction.
            </p>
          </div>
          {showMoreLink && (
            <Link
              href="/features/"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#648BFF] transition-opacity hover:opacity-85"
            >
              <span>All feature details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = ICONS[feature.iconName];
            return (
              <div
                key={feature.id}
                className="flex flex-col rounded-[12px] border border-white/[0.08] bg-[#141720] p-6"
              >
                <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#191D27] text-[#648BFF]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-[#F5F5F5]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9298A5]">
                  {feature.summary}
                </p>
                {showDetails && (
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
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

