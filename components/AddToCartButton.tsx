"use client";

import { useCart } from "../lib/cart";

export default function AddToCartButton({ id, disabled = false }: { id: string; disabled?: boolean }) {
  const { items, add } = useCart();
  const qty = items.find((i) => i.id === id)?.qty ?? 0;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => add(id)}
      className={`rounded-full px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9a441] ${
        qty > 0
          ? "border border-[#d9a441]/60 text-[#d9a441] hover:bg-[#d9a441]/10"
          : "bg-[#d9a441] text-[#0d0e0e] hover:bg-[#e8b858]"
      }`}
    >
      {disabled ? "Stock khatam" : qty > 0 ? `Cart mein ${qty}, aur daalein` : "Cart mein daalein"}
    </button>
  );
}