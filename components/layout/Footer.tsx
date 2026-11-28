import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import {
  GITHUB_ISSUES_URL,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
  PRODUCT_NAME,
  withBasePath,
} from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#0B0D12]">
      <Container className="py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#F5F5F5]"
            >
              <Image
                src={withBasePath("/icons/yt-video-downloader.ico")}
                alt={`${PRODUCT_NAME} icon`}
                width={20}
                height={20}
                className="h-5 w-5 rounded-[5px]"
              />
              <span>{PRODUCT_NAME}</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#9298A5]">
              A Windows desktop application for managing supported media downloads, built with Python and PySide6. Released under The Unlicense.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
              Product
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/download/"
                  className="text-[#9298A5] transition-colors hover:text-[#F5F5F5]"
                >
                  Download
                </Link>
              </li>
              <li>
                <Link
                  href="/features/"
                  className="text-[#9298A5] transition-colors hover:text-[#F5F5F5]"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/"
                  className="text-[#9298A5] transition-colors hover:text-[#F5F5F5]"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <Link
                  href="/faq/"
                  className="text-[#9298A5] transition-colors hover:text-[#F5F5F5]"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/about/"
                  className="text-[#9298A5] transition-colors hover:text-[#F5F5F5]"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
              Project
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#9298A5] transition-colors hover:text-[#F5F5F5]"
                >
                  GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#9298A5] transition-colors hover:text-[#F5F5F5]"
                >
                  Releases
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_ISSUES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#9298A5] transition-colors hover:text-[#F5F5F5]"
                >
                  Issues &amp; Bug Reports
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.08] pt-6 text-xs leading-relaxed text-[#9298A5] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {PRODUCT_NAME}. Public domain software under{" "}
            <a
              href={`${GITHUB_REPO_URL}/blob/main/LICENSE`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5F5F5] underline underline-offset-2 hover:text-[#648BFF]"
            >
              The Unlicense
            </a>
            .
          </p>
          <p className="max-w-xl sm:text-right">
            Disclaimer: Users must only download content they own, have explicit permission to download, or are otherwise legally authorized to download in accordance with applicable copyright laws and platform terms.
          </p>
        </div>
      </Container>
    </footer>
  );
}

