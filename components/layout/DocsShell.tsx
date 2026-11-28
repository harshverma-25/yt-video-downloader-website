import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import type { DocMeta } from "@/lib/docs";

interface DocsShellProps {
  docs: DocMeta[];
  activeSlug?: string;
  children: ReactNode;
}

export function DocsShell({ docs, activeSlug, children }: DocsShellProps) {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
          {/* Sidebar */}
          <aside aria-label="Documentation navigation">
            <div className="glass-surface rounded-[14px] p-3.5 lg:sticky lg:top-24">
              <p className="px-2.5 text-xs font-medium text-[#687080]">
                Documentation
              </p>
              <nav className="mt-2.5 flex flex-col gap-1">
                <Link
                  href="/docs/"
                  className={`rounded-[10px] px-2.5 py-2 text-sm transition-colors ${
                    !activeSlug
                      ? "bg-[#191D27] font-medium text-[#F5F5F5] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
                      : "text-[#9298A5] hover:bg-white/[0.04] hover:text-[#F5F5F5]"
                  }`}
                >
                  Overview
                </Link>
                {docs.map((doc) => {
                  const isActive = activeSlug === doc.slug;
                  return (
                    <Link
                      key={doc.slug}
                      href={`/docs/${doc.slug}/`}
                      className={`rounded-[10px] px-2.5 py-2 text-sm transition-colors ${
                        isActive
                          ? "bg-[#191D27] font-medium text-[#F5F5F5] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
                          : "text-[#9298A5] hover:bg-white/[0.04] hover:text-[#F5F5F5]"
                      }`}
                    >
                      {doc.title}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main doc content */}
          <div className="min-w-0">{children}</div>
        </div>
      </Container>
    </section>
  );
}
