"use client";

import { usePathname } from "next/navigation";

import { SiteHeader } from "@/components/site-header";
import { SITE_DISCLAIMER } from "@/lib/disclaimer";

export function ConditionalChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideGlobalChrome = pathname.startsWith("/dashboard");

  return (
    <>
      {!hideGlobalChrome ? <SiteHeader /> : null}
      <div className="flex-1">{children}</div>
      {!hideGlobalChrome ? (
        <footer className="border-t border-white/10 bg-zinc-950 py-8">
          <div className="mx-auto max-w-5xl px-4 text-xs leading-relaxed text-zinc-500 sm:px-6">
            <p>{SITE_DISCLAIMER}</p>
          </div>
        </footer>
      ) : null}
    </>
  );
}
