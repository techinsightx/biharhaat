import type { Metadata } from "next";
import PageShell from "../../components/PageShell";
import CartView from "../../components/CartView";

export const metadata: Metadata = {
  title: "Cart | Biharhaat",
};

export default function CartPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <h1
          className="text-4xl font-light leading-tight sm:text-5xl"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          आपका कार्ट
        </h1>
        <div className="mt-10">
          <CartView />
        </div>
      </div>
    </PageShell>
  );
}