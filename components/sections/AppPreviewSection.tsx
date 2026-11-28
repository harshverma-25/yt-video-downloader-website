import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PRODUCT_NAME, withBasePath } from "@/lib/constants";

export function AppPreviewSection() {
  return (
    <section className="border-b border-white/[0.08] py-12 sm:py-16">
      <Container>
        <div className="overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#141720] p-2 sm:p-3">
          <Image
            src={withBasePath("/images/preview.png")}
            alt={`${PRODUCT_NAME} desktop interface showing Single Video and YouTube Playlist tabs, format and quality selectors, and the Downloads Queue table`}
            width={1366}
            height={768}
            priority
            className="h-auto w-full rounded-[10px] border border-white/[0.06] object-cover"
          />
        </div>
        <p className="mt-3 text-center text-xs text-[#9298A5]">
          YT Video Downloader running on Windows — built with Python and PySide6.
        </p>
      </Container>
    </section>
  );
}

