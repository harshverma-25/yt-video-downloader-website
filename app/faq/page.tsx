import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { FAQ_ITEMS } from "@/lib/data";
import { GITHUB_ISSUES_URL } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "FAQ — Windows Support, SmartScreen & Dependencies",
  description:
    "Frequently asked questions about YT Video Downloader: free licensing, supported Windows versions, installer vs. portable, SmartScreen, dependencies, and bug reporting.",
  path: "/faq/",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={getFaqSchema()} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq/" },
        ])}
      />
      <section className="relative overflow-hidden pt-10 pb-4 sm:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[260px] bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(100,139,255,0.09),transparent_72%)]"
        />
        <Container className="relative">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "FAQ" }]} />
          <h1 className="animate-enter text-3xl font-medium tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl">
            Frequently asked questions
          </h1>
          <p className="animate-enter-delay-1 mt-3 max-w-2xl text-base leading-relaxed text-[#9298A5]">
            Answers to common questions about installing, updating, and using YT Video Downloader on Windows.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <Accordion items={FAQ_ITEMS} />

          <div className="glass-surface mt-8 rounded-[14px] p-6 text-sm text-[#9298A5]">
            Need more help? Check the{" "}
            <Link href="/docs/troubleshooting/" className="text-[#648BFF] underline underline-offset-2">
              Troubleshooting guide
            </Link>{" "}
            or open an issue on{" "}
            <a
              href={GITHUB_ISSUES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#648BFF] underline underline-offset-2"
            >
              GitHub Issues
            </a>
            .
          </div>
        </Container>
      </section>
    </>
  );
}
