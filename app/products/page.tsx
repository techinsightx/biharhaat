import type { Metadata } from "next";
import { Suspense } from "react";
import PageShell from "../../components/PageShell";
import ProductBrowser from "../../components/ProductBrowser";

export const metadata: Metadata = {
  title: "The Heritage Collection | Biharhaat",
  description: "Experience the grandeur of Bihar. Makhana, Sattu, Madhubani Art, Silk, and Litchi, curated with world-class cinematic precision.",
};

// 👇 Child Component: Yahan async searchParams handle hoga
async function ProductsContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  return (
    <div className="relative z-10 rounded-xl bg-[#040506] p-4 sm:p-8">
      <ProductBrowser initialCategory={category} />
    </div>
  );
}

// 👇 Main Page Component: Static shell + Suspense boundary
export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <PageShell>
      <div className="relative min-h-screen w-full overflow-hidden">
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:py-32">
          
          {/* 1. Cinematic Title (Opposite Rainbow Shimmer: Left) */}
          <h1
            className="hero-in shimmer-title text-5xl font-black tracking-tight leading-none sm:text-7xl lg:text-8xl"
            style={{ fontFamily: "var(--font-display), serif", "--d": "0.1s" } as React.CSSProperties}
          >
            बिहार की धरोहर
            <span className="block text-3xl sm:text-5xl lg:text-6xl mt-2 text-[#e9e2d4]">
              सारे प्रोडक्ट
            </span>
          </h1>

          {/* 2. Cinematic Subtitle (Opposite Rainbow Shimmer: Right) */}
          <p
            className="hero-in shimmer-subtitle mt-8 max-w-2xl text-lg font-medium tracking-wide sm:text-xl md:text-2xl"
            style={{ "--d": "0.3s" } as React.CSSProperties}
          >
            बिहार के ज़िले-ज़िले से, सीधे कारीगर के हाथों से।
            <span className="mt-3 block text-base font-normal text-[#e9e2d4]/60 sm:text-lg">
              Experience the grandeur of Makhana, Madhubani Art, Silk & Litchi.
            </span>
          </p>

          {/* 3. Futuristic Canvas for Product Browser (No Blur, Sharp Edges) */}
          <div
            className="hero-in mt-16 relative rounded-2xl border border-[#d9a441]/30 bg-[#0d0f12] p-1 sm:p-2"
            style={{ "--d": "0.5s" } as React.CSSProperties}
          >
            {/* Inner sharp accent line (World-class micro-detail) */}
            <div className="absolute inset-0 rounded-2xl border border-[#00e5ff]/20 pointer-events-none" />
            
            {/* Suspense Fallback: Cinematic loading skeleton */}
            <Suspense fallback={
              <div className="relative z-10 rounded-xl bg-[#040506] p-4 sm:p-8 flex flex-col items-center justify-center min-h-[300px]">
                <div className="h-1 w-48 overflow-hidden rounded-full bg-[#141717] mb-4">
                  <div className="h-full w-1/3 animate-[shimmerLeft_1.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-[#d9a441] to-transparent" />
                </div>
                <p className="shimmer-subtitle text-sm font-medium tracking-[0.2em] text-[#e9e2d4]/60 uppercase">
                  Curating the finest...
                </p>
              </div>
            }>
              <ProductsContent searchParams={searchParams} />
            </Suspense>
          </div>

        </div>
      </div>
    </PageShell>
  );
}