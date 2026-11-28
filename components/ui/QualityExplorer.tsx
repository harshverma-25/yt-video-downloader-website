"use client";

import { useState } from "react";

const PRESETS = [
  { label: "8K", value: "4320p", detail: "7680x4320 (when available)" },
  { label: "4K", value: "2160p", detail: "3840x2160 Ultra HD" },
  { label: "2K", value: "1440p", detail: "2560x1440 Quad HD" },
  { label: "1080p", value: "1080p", detail: "1920x1080 Full HD" },
  { label: "720p", value: "720p", detail: "1280x720 HD" },
  { label: "Best", value: "Best", detail: "Highest available stream" },
] as const;

export function QualityExplorer() {
  const [selected, setSelected] = useState<string>("4320p");
  const active = PRESETS.find((item) => item.value === selected) ?? PRESETS[0];

  return (
    <div className="mt-5 border-t border-white/[0.06] pt-4">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Supported quality presets">
        {PRESETS.map((preset) => {
          const isSelected = preset.value === selected;
          return (
            <button
              key={preset.value}
              type="button"
              onClick={() => setSelected(preset.value)}
              aria-pressed={isSelected}
              className={`rounded-[8px] border px-2.5 py-1 font-mono text-xs tabular-nums transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] ${
                isSelected
                  ? "border-[#648BFF]/40 bg-[#648BFF]/15 text-[#F5F5F5]"
                  : "border-white/[0.08] bg-[#191D27]/80 text-[#9298A5] hover:border-white/[0.16] hover:text-[#F5F5F5]"
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>
      <p className="mt-2.5 font-mono text-[11px] text-[#687080] tabular-nums">
        Selected preset: <span className="text-[#9298A5]">{active.detail}</span>
      </p>
    </div>
  );
}

