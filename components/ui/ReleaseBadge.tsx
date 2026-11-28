"use client";

import { useEffect, useState } from "react";
import { FALLBACK_VERSION, GITHUB_API_LATEST_RELEASE } from "@/lib/constants";

interface ReleaseInfo {
  version: string;
  publishedAt: string | null;
}

const CACHE_KEY = "ytvd_latest_release";
const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

export function useLatestRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>({
    version: FALLBACK_VERSION,
    publishedAt: null,
  });

  useEffect(() => {
    let active = true;

    async function loadLatestRelease() {
      try {
        const cached = sessionStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached) as ReleaseInfo & { timestamp: number };
          if (Date.now() - parsed.timestamp < CACHE_TTL_MS && parsed.version) {
            if (active) {
              setRelease({
                version: parsed.version,
                publishedAt: parsed.publishedAt ?? null,
              });
            }
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }

      try {
        const res = await fetch(GITHUB_API_LATEST_RELEASE, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) return;
        const data = (await res.json()) as {
          tag_name?: string;
          published_at?: string;
        };
        if (!active || !data.tag_name) return;

        const next: ReleaseInfo = {
          version: data.tag_name,
          publishedAt: data.published_at ?? null,
        };
        setRelease(next);
        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ ...next, timestamp: Date.now() })
          );
        } catch {
          // Ignore storage errors
        }
      } catch {
        // Keep fallback version silently on network/rate-limit error
      }
    }

    void loadLatestRelease();

    return () => {
      active = false;
    };
  }, []);

  return release;
}

export function ReleaseVersionText() {
  const { version } = useLatestRelease();
  return <span>{version}</span>;
}
