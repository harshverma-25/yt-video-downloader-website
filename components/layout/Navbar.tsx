"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Download, Menu, X, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GITHUB_REPO_URL, PRODUCT_NAME, withBasePath } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Features", href: "/features/" },
  { label: "Documentation", href: "/docs/" },
  { label: "Guides", href: "/blog/" },
  { label: "FAQ", href: "/faq/" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/docs/" || href === "/blog/") {
      return pathname?.startsWith(href.slice(0, -1));
    }
    return pathname === href || pathname === href.slice(0, -1);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0B0D12]/75 backdrop-blur-xl shadow-[inset_0_-1px_0_0_rgba(255,255,255,0.03)]">
      <Container>
        <nav
          aria-label="Primary navigation"
          className="flex h-16 items-center justify-between gap-4"
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-medium tracking-tight text-[#F5F5F5] transition-opacity hover:opacity-85"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src={withBasePath("/icons/yt-video-downloader.ico")}
              alt={`${PRODUCT_NAME} icon`}
              width={24}
              height={24}
              className="h-6 w-6 rounded-[7px]"
            />
            <span>{PRODUCT_NAME}</span>
          </Link>

          {/* Desktop frosted pill links */}
          <div className="hidden items-center gap-1 rounded-[12px] border border-white/[0.07] bg-[#141720]/70 p-1 md:flex">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-[8px] px-3 py-1.5 text-sm transition-[color,background-color] duration-150 ${
                    active
                      ? "bg-[#191D27] font-medium text-[#F5F5F5] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]"
                      : "text-[#9298A5] hover:bg-white/[0.04] hover:text-[#F5F5F5]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-sm text-[#9298A5] transition-[color,background-color] duration-150 hover:bg-white/[0.04] hover:text-[#F5F5F5]"
            >
              <span>GitHub</span>
              <ExternalLink
                strokeWidth={1.5}
                className="h-3.5 w-3.5 text-[#687080]"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/download/"
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#648BFF] px-4 py-2 text-sm font-medium text-[#0B0D12] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28)] transition-[background-color,transform] duration-150 hover:bg-[#7A9CFF] active:scale-[0.98]"
            >
              <Download strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
              <span>Download</span>
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-[10px] border border-white/[0.1] bg-[#141720]/80 p-2 text-[#F5F5F5] transition-colors hover:border-white/[0.18] md:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X strokeWidth={1.5} className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu strokeWidth={1.5} className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* Mobile navigation drawer */}
        <div
          id="mobile-navigation"
          className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out md:hidden ${
            mobileOpen
              ? "grid-rows-[1fr] opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="border-t border-white/[0.08] py-4">
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-[10px] px-3 py-2.5 text-sm transition-colors ${
                      isActive(item.href)
                        ? "bg-[#191D27] font-medium text-[#F5F5F5]"
                        : "text-[#9298A5] hover:bg-[#141720] hover:text-[#F5F5F5]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-[10px] px-3 py-2.5 text-sm text-[#9298A5] transition-colors hover:bg-[#141720] hover:text-[#F5F5F5]"
                >
                  <span>GitHub</span>
                  <ExternalLink
                    strokeWidth={1.5}
                    className="h-3.5 w-3.5 text-[#687080]"
                    aria-hidden="true"
                  />
                </a>
                <div className="pt-2">
                  <Link
                    href="/download/"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#648BFF] px-4 py-2.5 text-sm font-medium text-[#0B0D12] transition-colors hover:bg-[#7A9CFF] active:scale-[0.99]"
                  >
                    <Download strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                    <span>Download for Windows</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}
