import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PRODUCT_NAME, withBasePath } from "@/lib/constants";

export function AppPreviewSection() {
  return (
    <section className="border-b border-white/[0.08] pb-16 pt-2 sm:pb-24">
      <Container>
        <div className="animate-enter-delay-3 overflow-hidden rounded-[14px] border border-white/[0.09] bg-[#141720] p-2 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.65)]">
          <div className="flex items-center justify-between px-2.5 pb-2 pt-0.5 text-xs text-[#687080]">
            <div className="flex items-center gap-2">
              <Image
                src={withBasePath("/icons/yt-video-downloader.ico")}
                alt=""
                width={14}
                height={14}
                className="h-3.5 w-3.5 rounded-[3px]"
              />
              <span className="font-medium text-[#9298A5]">{PRODUCT_NAME}</span>
            </div>
            <span className="font-mono text-[11px] tabular-nums">
              Python &middot; PySide6
            </span>
          </div>
          <Image
            src={withBasePath("/images/preview.png")}
            alt={`${PRODUCT_NAME} desktop interface showing Single Video and YouTube Playlist tabs, format and quality selectors, and the Downloads Queue table`}
            width={1366}
            height={768}
            priority
            className="h-auto w-full rounded-[8px] border border-white/[0.06] object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
