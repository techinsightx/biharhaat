"use client";

import Link from "next/link";
import { useCart } from "../lib/cart";
import { getProduct, formatINR, type Product } from "../lib/products";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9a441]";

export default function CartView() {
  const { items, ready, setQty, remove, clear } = useCart();

  if (!ready) {
    return <p className="text-[#e9e2d4]/50">Cart khul raha hai...</p>;
  }

  const lines = items
    .map((i) => ({ product: getProduct(i.id), qty: i.qty }))
    .filter((l): l is { product: Product; qty: number } => Boolean(l.product));

  if (lines.length === 0) {
    return (
      <div className="rounded-2xl bg-[#141717] p-10 text-center">
        <p className="text-xl" style={{ fontFamily: "var(--font-display), serif" }}>
          Aapka cart khali hai
        </p>
        <p className="mt-2 text-[#e9e2d4]/60">Bihar ka kuch accha saaman chun kar yahan daalein.</p>
        <Link
          href="/products"
          className={`mt-6 inline-block rounded-full bg-[#d9a441] px-7 py-3 font-medium text-[#0d0e0e] hover:bg-[#e8b858] ${focus}`}
        >
          Products dekhein
        </Link>
      </div>
    );
  }

  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const totalQty = lines.reduce((n, l) => n + l.qty, 0);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <ul className="divide-y divide-[#e9e2d4]/10 border-y border-[#e9e2d4]/10">
        {lines.map(({ product: p, qty }) => (
          <li key={p.id} className="flex gap-4 py-5">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-[#1f3336] to-[#121414]">
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
              ) : (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center text-4xl font-light text-[#d9a441]/70"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  {p.titleHi.charAt(0)}
                </span>
              )}
            </div>

            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-lg font-light" style={{ fontFamily: "var(--font-display), serif" }}>
                    {p.titleHi}
                  </p>
                  <p className="truncate text-sm text-[#e9e2d4]/65">{p.title}</p>
                  <p className="text-xs text-[#e9e2d4]/45">
                    {p.seller}, {p.district} · {p.unit}
                  </p>
                </div>
                <p className="shrink-0 font-medium text-[#d9a441]">{formatINR(p.price * qty)}</p>
              </div>

              <div className="mt-auto flex items-center justify-between pt-3">
                <div className="inline-flex items-center rounded-full border border-[#e9e2d4]/20">
                  <button
                    type="button"
                    aria-label={`${p.title} kam karein`}
                    onClick={() => setQty(p.id, qty - 1)}
                    className={`h-9 w-9 rounded-full text-lg hover:bg-[#e9e2d4]/10 ${focus}`}
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-sm" aria-live="polite">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label={`${p.title} badhayein`}
                    disabled={qty >= p.stock}
                    onClick={() => setQty(p.id, Math.min(qty + 1, p.stock))}
                    className={`h-9 w-9 rounded-full text-lg hover:bg-[#e9e2d4]/10 disabled:opacity-30 ${focus}`}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => remove(p.id)}
                  className={`text-sm text-[#e9e2d4]/55 underline underline-offset-4 hover:text-white ${focus}`}
                >
                  Hatayein
                </button>
              </div>
              {qty >= p.stock && (
                <p className="mt-2 text-xs text-[#d9a441]">Itna hi stock bacha hai.</p>
              )}
            </div>
          </li>
        ))}
      </ul>

      {/* summary */}
      <aside className="h-fit rounded-2xl bg-[#141717] p-6">
        <h2 className="text-xl font-light" style={{ fontFamily: "var(--font-display), serif" }}>
          Order ka hisaab
        </h2>
        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-[#e9e2d4]/65">Saaman ({totalQty})</dt>
            <dd>{formatINR(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#e9e2d4]/65">Delivery</dt>
            <dd className="text-[#e9e2d4]/65">Checkout par judegi</dd>
          </div>
          <div className="flex justify-between border-t border-[#e9e2d4]/10 pt-3 text-base">
            <dt>Kul</dt>
            <dd className="font-medium text-[#d9a441]">{formatINR(subtotal)}</dd>
          </div>
        </dl>

        <button
          type="button"
          disabled
          className="mt-6 w-full cursor-not-allowed rounded-full bg-[#d9a441] px-6 py-3 font-medium text-[#0d0e0e] opacity-40"
        >
          Checkout (login ke baad)
        </button>
        <p className="mt-3 text-xs text-[#e9e2d4]/45">
          Login aur payment agle steps mein jud jayenge.
        </p>

        <button
          type="button"
          onClick={clear}
          className={`mt-5 text-sm text-[#e9e2d4]/55 underline underline-offset-4 hover:text-white ${focus}`}
        >
          Cart khali karein
        </button>
      </aside>
    </div>
  );
}