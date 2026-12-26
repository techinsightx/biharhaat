"use client";

import { useMemo, useState } from "react";
import { PRODUCTS, formatINR } from "../lib/products";
import { useCart } from "../lib/cart";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9a441]";

const CATEGORIES = ["Sab", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];
const DISTRICTS = ["Sab zile", ...Array.from(new Set(PRODUCTS.map((p) => p.district))).sort()];

type Sort = "new" | "low" | "high";

export default function ProductBrowser({ initialCategory = "Sab" }: { initialCategory?: string }) {
  const { items, add } = useCart();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState(CATEGORIES.includes(initialCategory) ? initialCategory : "Sab");
  const [district, setDistrict] = useState("Sab zile");
  const [sort, setSort] = useState<Sort>("new");

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    let out = PRODUCTS.filter(
      (p) =>
        (category === "Sab" || p.category === category) &&
        (district === "Sab zile" || p.district === district) &&
        (!term ||
          p.title.toLowerCase().includes(term) ||
          p.titleHi.includes(term) ||
          p.seller.toLowerCase().includes(term))
    );
    if (sort === "low") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "high") out = [...out].sort((a, b) => b.price - a.price);
    return out;
  }, [q, category, district, sort]);

  const inCart = (id: string) => items.find((i) => i.id === id)?.qty ?? 0;

  const field =
    "rounded-lg border border-[#e9e2d4]/15 bg-[#141717] px-3 py-2.5 text-sm text-[#e9e2d4] placeholder:text-[#e9e2d4]/40";

  return (
    <div>
      {/* filters */}
      <div className="flex flex-col gap-4">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Makhana, sattu, silk ya seller ka naam khojein"
          aria-label="Product khojein"
          className={`${field} w-full sm:max-w-md ${focus}`}
        />

        <div className="flex flex-wrap gap-2" role="group" aria-label="Category">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${focus} ${
                category === c
                  ? "border-[#d9a441] bg-[#d9a441] text-[#0d0e0e]"
                  : "border-[#e9e2d4]/20 text-[#e9e2d4]/75 hover:border-[#e9e2d4]/50"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            aria-label="Zila"
            className={`${field} ${focus}`}
          >
            {DISTRICTS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            aria-label="Sort"
            className={`${field} ${focus}`}
          >
            <option value="new">Naye pehle</option>
            <option value="low">Kam daam pehle</option>
            <option value="high">Zyada daam pehle</option>
          </select>
        </div>
      </div>

      <p className="mt-8 text-sm text-[#e9e2d4]/55" aria-live="polite">
        {list.length} product mile
      </p>

      {/* grid */}
      {list.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-[#141717] p-10 text-center">
          <p className="text-lg">Is filter se koi product nahi mila.</p>
          <button
            type="button"
            onClick={() => {
              setQ("");
              setCategory("Sab");
              setDistrict("Sab zile");
            }}
            className={`mt-4 rounded-full border border-[#d9a441]/60 px-5 py-2 text-[#d9a441] hover:bg-[#d9a441] hover:text-[#0d0e0e] ${focus}`}
          >
            Filter hatayein
          </button>
        </div>
      ) : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => {
            const qty = inCart(p.id);
            const out = p.stock <= 0;
            return (
              <li key={p.id} className="flex flex-col overflow-hidden rounded-2xl bg-[#141717]">
                {/* image / placeholder */}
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
                  <p className="mt-2 text-sm text-[#e9e2d4]/50">
                    {p.seller}, {p.district}
                  </p>

                  <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                    <div>
                      <p className="text-lg font-medium text-[#d9a441]">{formatINR(p.price)}</p>
                      <p className="text-xs text-[#e9e2d4]/50">{p.unit}</p>
                    </div>
                    <button
                      type="button"
                      disabled={out}
                      onClick={() => add(p.id)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${focus} ${
                        qty > 0
                          ? "border border-[#d9a441]/60 text-[#d9a441] hover:bg-[#d9a441]/10"
                          : "bg-[#d9a441] text-[#0d0e0e] hover:bg-[#e8b858]"
                      }`}
                    >
                      {out ? "Stock khatam" : qty > 0 ? `Cart mein ${qty}, aur daalein` : "Cart mein daalein"}
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}