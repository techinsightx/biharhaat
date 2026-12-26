import { display, body } from "../lib/fonts";
import SiteHeader from "./SiteHeader";

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${display.variable} ${body.variable} relative flex min-h-screen flex-col bg-[#0d0e0e] text-[#e9e2d4] antialiased`}
      style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.07] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-[#e9e2d4]/10 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-[#e9e2d4]/55 sm:flex-row sm:justify-between">
          <span>Bihar ke local products ka apna bazaar.</span>
          <span>© 2026 Biharhaat</span>
        </div>
      </footer>
    </div>
  );
}