import Link from "next/link";
import FluidWave from "../components/FluidWave";
import SiteHeader from "../components/SiteHeader";
import AddToCartButton from "../components/AddToCartButton";
import { PRODUCTS, formatINR } from "../lib/products";

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9a441]";

const categories = [
  { en: "Makhana", hi: "मखाना", place: "Mithilanchal, Darbhanga" },
  { en: "Sattu", hi: "सत्तू", place: "Patna, Saran" },
  { en: "Madhubani Art", hi: "मधुबनी कला", place: "Madhubani" },
  { en: "Bhagalpuri Silk", hi: "भागलपुरी सिल्क", place: "Bhagalpur" },
  { en: "Shahi Litchi", hi: "शाही लीची", place: "Muzaffarpur" },
];

const FEATURED_IDS = ["makhana-250", "madhubani-print", "silk-saree", "litchi-1kg"];
const featured = FEATURED_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
  (p): p is (typeof PRODUCTS)[number] => Boolean(p)
);

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0d0e0e] text-[#e9e2d4]">
      {/* matte film grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.07] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />

      {/* NAV (hero ke upar tairta hua) */}
      <div className="absolute inset-x-0 top-0 z-30 [&>header]:border-transparent">
        <SiteHeader />
      </div>

      <main>
        {/* HERO */}
        <section className="relative isolate flex min-h-[100svh] items-start overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[-10%] -z-10 h-[70%] w-[90%] -translate-x-1/2"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(217,164,65,0.16) 0%, rgba(217,164,65,0.04) 40%, transparent 70%)",
            }}
          />

          <div className="mx-auto w-full max-w-6xl px-5 pt-36 sm:px-8 sm:pt-44">
            <h1
              className="hero-in max-w-4xl text-[clamp(2.6rem,8.5vw,6.5rem)] font-light leading-[1.12] tracking-tight"
              style={{ ...delay(0.1), fontFamily: "var(--font-display), serif" }}
            >
              बिहार की मिट्टी,
              <br />
              आपके घर तक।
            </h1>
            <p
              className="hero-in mt-7 max-w-md text-base leading-relaxed text-[#e9e2d4]/70 sm:text-lg"
              style={delay(0.45)}
            >
              Makhana, sattu, Madhubani art aur Bhagalpuri silk, seedha Bihar ke kisan aur karigar se.
            </p>
            <div className="hero-in mt-9 flex flex-wrap items-center gap-4" style={delay(0.75)}>
              <Link
                href="/products"
                className={`rounded-full bg-[#d9a441] px-7 py-3 font-medium text-[#0d0e0e] transition-colors hover:bg-[#e8b858] ${focus}`}
              >
                Khareedna shuru karein
              </Link>
              <Link
                href="/login"
                className={`px-3 py-3 text-[#e9e2d4]/80 underline decoration-[#e9e2d4]/30 underline-offset-4 hover:text-white ${focus}`}
              >
                Seller ban kar bechein
              </Link>
            </div>
          </div>

          <FluidWave />

          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#0b0c0c]"
          />
        </section>

        {/* CATEGORIES */}
        <section className="bg-[#0b0c0c] px-5 pb-8 pt-24 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <h2
              className="max-w-xl text-3xl font-light leading-snug sm:text-4xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Zila-zila ka swaad aur hunar
            </h2>

            <ul className="mt-12 divide-y divide-[#e9e2d4]/10 border-y border-[#e9e2d4]/10">
              {categories.map((c) => (
                <li key={c.en}>
                  <Link
                    href={`/products?category=${encodeURIComponent(c.en)}`}
                    className={`group flex items-baseline justify-between gap-6 py-6 transition-colors hover:bg-[#e9e2d4]/[0.03] sm:py-8 ${focus}`}
                  >
                    <span
                      className="text-3xl font-light transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl"
                      style={{ fontFamily: "var(--font-display), serif" }}
                    >
                      {c.hi}
                    </span>
                    <span className="text-right text-sm text-[#e9e2d4]/60 sm:text-base">
                      <span className="block text-[#d9a441]">{c.en}</span>
                      {c.place}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FEATURED */}
        <section className="bg-[#0b0c0c] px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2
                className="max-w-xl text-3xl font-light leading-snug sm:text-4xl"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                Is hafte ke chune hue saaman
              </h2>
              <Link
                href="/products"
                className={`text-[#d9a441] underline decoration-[#d9a441]/40 underline-offset-4 hover:decoration-[#d9a441] ${focus}`}
              >
                Sab products dekhein
              </Link>
            </div>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p) => (
                <li key={p.id} className="flex flex-col overflow-hidden rounded-2xl bg-[#141717]">
                  <div className="relative aspect-[4/3] bg-gradient-to-br from-[#1f3336] to-[#121414]">
                    {p.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center text-6xl font-light text-[#d9a441]/70"
                        style={{ fontFamily: "var(--font-display), serif" }}
                      >
                        {p.titleHi.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-xl font-light" style={{ fontFamily: "var(--font-display), serif" }}>
                      {p.titleHi}
                    </h3>
                    <p className="text-sm text-[#e9e2d4]/70">{p.title}</p>
                    <p className="mt-2 text-sm text-[#e9e2d4]/50">{p.district}</p>
                    <div className="mt-auto pt-5">
                      <p className="text-lg font-medium text-[#d9a441]">{formatINR(p.price)}</p>
                      <p className="mb-3 text-xs text-[#e9e2d4]/50">{p.unit}</p>
                      <AddToCartButton id={p.id} disabled={p.stock <= 0} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SELLER CTA */}
        <section className="bg-[#0b0c0c] px-5 pb-24 sm:px-8">
          <div className="mx-auto max-w-6xl rounded-2xl bg-[#141717] p-8 sm:p-14">
            <h2
              className="max-w-2xl text-3xl font-light leading-snug sm:text-4xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Aap kisan ya karigar hain? Apni dukaan Biharhaat par kholein.
            </h2>
            <p className="mt-4 max-w-lg text-[#e9e2d4]/65">
              Phone number se login karein, photo daalein, aur poore desh mein bechein.
            </p>
            <Link
              href="/login"
              className={`mt-8 inline-block rounded-full border border-[#d9a441]/60 px-7 py-3 text-[#d9a441] transition-colors hover:bg-[#d9a441] hover:text-[#0d0e0e] ${focus}`}
            >
              Seller account banayein
            </Link>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#e9e2d4]/10 bg-[#0b0c0c] px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-3">
          <div>
            <p className="text-2xl" style={{ fontFamily: "var(--font-display), serif" }}>
              बिहारहाट
            </p>
            <p className="mt-3 max-w-xs text-sm text-[#e9e2d4]/55">
              Bihar ke local products ka apna bazaar.
            </p>
          </div>
          <nav aria-label="Khareedein" className="text-sm">
            <p className="mb-3 text-[#e9e2d4]">Khareedein</p>
            <ul className="space-y-2 text-[#e9e2d4]/60">
              <li><Link href="/products" className={`hover:text-white ${focus}`}>Sab products</Link></li>
              <li><Link href="/sellers" className={`hover:text-white ${focus}`}>Sellers</Link></li>
              <li><Link href="/cart" className={`hover:text-white ${focus}`}>Cart</Link></li>
            </ul>
          </nav>
          <nav aria-label="Seller" className="text-sm">
            <p className="mb-3 text-[#e9e2d4]">Bechein</p>
            <ul className="space-y-2 text-[#e9e2d4]/60">
              <li><Link href="/login" className={`hover:text-white ${focus}`}>Login / Signup</Link></li>
              <li><Link href="/dashboard" className={`hover:text-white ${focus}`}>Seller dashboard</Link></li>
            </ul>
          </nav>
        </div>
        <p className="mx-auto mt-10 max-w-6xl text-xs text-[#e9e2d4]/40">© 2026 Biharhaat</p>
      </footer>
    </div>
  );
}