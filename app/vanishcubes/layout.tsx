import type { Metadata, Viewport } from "next";
import { Tomorrow } from "next/font/google";
import Link from "next/link";
import { VANISH } from "./site";
import { Tagline, Wordmark } from "./wordmark";

const tomorrow = Tomorrow({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-vanish-display",
});

export const metadata: Metadata = {
  title: `${VANISH.name} · ${VANISH.tagline.join(" ")}`,
  description: VANISH.description,
  openGraph: {
    siteName: VANISH.name,
    title: VANISH.name,
    description: VANISH.description,
    url: "/vanishcubes",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

/// Vanishcubes' pages wear the game's look, not Rioa's: plaster on true black, the game's own
/// typeface and its wordmark, with Rioa credited in the footer. The header and footer keep to the
/// column the support and privacy pages are read in; on the product page they open out to its
/// width, and the header leaves the line under the name to the hero (`vanish-bar` in globals.css).
export default function VanishcubesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navLink =
    "vanish-label inline-flex items-center min-h-11 text-xs sm:text-[13px] text-vanish-plaster/80 hover:text-vanish-plaster transition-colors";
  const footLink = "inline-flex items-center min-h-11 hover:text-vanish-plaster transition-colors";
  return (
    <div
      className={`vanish-page ${tomorrow.variable} min-h-screen flex flex-col bg-vanish-black text-vanish-plaster font-vanish-sans`}
    >
      <header className="border-b border-vanish-plaster/10">
        {/* On phones the three links do not fit beside the name, so they go under the line. */}
        <div className="vanish-bar mx-auto px-6 pt-4 pb-1 sm:pb-4 flex flex-wrap items-center justify-between gap-x-4">
          <Link href="/vanishcubes" aria-label={`${VANISH.name} home`} className="inline-flex items-center min-h-11">
            <Wordmark className="text-xl sm:text-[26px]" />
          </Link>
          <nav
            aria-label={VANISH.name}
            className="order-last w-full sm:order-none sm:w-auto flex items-center gap-x-6 sm:gap-x-7"
          >
            <Link href="/vanishcubes#play" className={navLink}>How it plays</Link>
            <Link href="/vanishcubes/support" className={navLink}>Support</Link>
            <Link href="/vanishcubes/privacy" className={navLink}>Privacy</Link>
          </nav>
          <Tagline className="vanish-bar-line w-full mt-1.5 mb-2" />
        </div>
      </header>
      <main className="grow">{children}</main>
      <footer className="border-t border-vanish-plaster/10">
        <div className="vanish-bar mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-1 text-base text-vanish-plaster/80">
          <span>
            {VANISH.name} is made by{" "}
            <Link href="/" className="vanish-link">
              Rioa
            </Link>
          </span>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
            <Link href="/vanishcubes/support" className={footLink}>Support</Link>
            <Link href="/vanishcubes/privacy" className={footLink}>Privacy policy</Link>
            <a href={`mailto:${VANISH.supportEmail}`} className={footLink}>{VANISH.supportEmail}</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
