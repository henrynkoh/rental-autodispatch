import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";

import { ConditionalChrome } from "@/components/layout/ConditionalChrome";
import { SiteHeader } from "@/components/site-header";
import { SITE_NAME } from "@/lib/site";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Rental Management Hub: Claude Code + Forge for listings, tenant screening, leases, rent reminders, payment journey logging, maintenance, and communications — with AI agents and MCP (educational).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-zinc-950 font-sans text-zinc-100">
        <Suspense
          fallback={
            <>
              <SiteHeader />
              <div className="flex-1">{children}</div>
            </>
          }
        >
          <ConditionalChrome>{children}</ConditionalChrome>
        </Suspense>
      </body>
    </html>
  );
}
