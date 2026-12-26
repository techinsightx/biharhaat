import type { Metadata } from "next";
import PageShell from "../../components/PageShell";
import ProductBrowser from "../../components/ProductBrowser";

export const metadata: Metadata = {
  title: "Products | Biharhaat",
  description: "Bihar ke kisan aur karigaron ke makhana, sattu, Madhubani art, silk aur litchi.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  return (
    <PageShell>
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <h1
          className="text-4xl font-light leading-tight sm:text-5xl"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          सारे प्रोडक्ट
        </h1>
        <p className="mt-3 max-w-lg text-[#e9e2d4]/65">
          Bihar ke zile-zile se, seedha banane wale ke haath se.
        </p>
        <div className="mt-10">
          <ProductBrowser initialCategory={category} />
        </div>
      </div>
    </PageShell>
  );
}