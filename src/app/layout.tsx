import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

/**
 * Type stacks per the binding spec (Fable MAX 06-10-2026).
 * Bodoni Moda + Geist + Geist Mono stand in for the spec's Editorial New +
 * Söhne pair until Pangram Pangram / Klim commercial licenses are confirmed.
 * Free, premium, and unburned across the roster — distance clearance holds.
 */
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = "https://shamarhandwash.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Shamar's Hand Wash · 635 South 19th St, Newark NJ",
  description:
    "Hand car wash on South 19th Street, Newark. Two buckets, one mitt, straight lines, never circles. Open every day 8 AM to 8 PM. Call or text (201) 705-7514.",
  openGraph: {
    title: "Shamar's Hand Wash · 635 South 19th St, Newark NJ",
    description:
      "Hand wash on South 19th Street. Two hands on every panel, never a machine.",
    url: SITE_URL,
    siteName: "Shamar's Hand Wash",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0a08",
  width: "device-width",
  initialScale: 1,
};

/**
 * Reveal arming + force-reveal safety net (06-08 doctrine).
 * Inline beforeInteractive script: arms reveals on visible tabs, force-reveals
 * everything after 2.5s no matter what. Timers fire even in backgrounded tabs.
 */
const REVEAL_BOOT = `
(function(){
  try {
    var d = document.documentElement;
    if (document.visibilityState !== 'hidden') d.classList.add('reveal-armed');
    setTimeout(function(){ d.classList.add('reveal-done'); }, 2500);
  } catch(e) {}
})();
`.trim();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bodoni.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_BOOT }} />
      </head>
      <body>
        <a href="#prices" className="skip-link">
          Skip to prices
        </a>
        {children}
      </body>
    </html>
  );
}
