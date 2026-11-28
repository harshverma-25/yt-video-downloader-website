"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  text: string;
  label?: string;
}

export function CopyButton({ text, label = "Copy" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied to clipboard" : `${label} command`}
      className="inline-flex items-center gap-1.5 rounded-[8px] border border-white/[0.1] bg-[#191D27] px-2.5 py-1 text-xs font-medium text-[#9298A5] transition-[color,border-color,background-color,transform] duration-150 hover:border-white/[0.2] hover:text-[#F5F5F5] active:scale-[0.97]"
    >
      {copied ? (
        <>
          <Check strokeWidth={1.75} className="h-3.5 w-3.5 text-[#648BFF]" aria-hidden="true" />
          <span className="text-[#F5F5F5]">Copied</span>
        </>
      ) : (
        <>
          <Copy strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

