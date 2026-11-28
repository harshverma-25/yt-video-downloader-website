import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { FAQ_ITEMS } from "@/lib/data";
import { GITHUB_ISSUES_URL } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "FAQ",
  description:
    "Frequently asked questions about YT Video Downloader: licensing, supported Windows versions, installer vs. portable, SmartScreen, dependencies, and bug reporting.",
  path: "/faq/",
});

export default function FaqPage() {
  return (
    <>
      <section className="border-b border-white/[0.08] py-12 sm:py-16">
        <Container>
          <h1 className="text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
            Frequently asked questions
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#9298A5]">
            Answers to common questions about installing, updating, and using YT Video Downloader on Windows.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <Accordion items={FAQ_ITEMS} />

          <div className="mt-10 rounded-[12px] border border-white/[0.08] bg-[#141720] p-6 text-sm text-[#9298A5]">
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

