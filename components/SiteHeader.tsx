"use client";

import Link from "next/link";
import { useCart } from "../lib/cart";
import { useAuth } from "../lib/auth";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9a441]";

export default function SiteHeader() {
  const { count, ready } = useCart();
  const { user, loading } = useAuth();

  return (
    <header className="border-b border-[#e9e2d4]/10">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link
          href="/"
          className={`text-2xl font-semibold tracking-wide ${focus}`}
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          बिहारहाट
        </Link>
        <div className="flex items-center gap-5 text-sm text-[#e9e2d4]/80 sm:gap-8">
          <Link href="/products" className={`hover:text-white ${focus}`}>
            Products
          </Link>
          <Link href="/cart" className={`hover:text-white ${focus}`}>
            Cart{ready && count > 0 ? ` (${count})` : ""}
          </Link>
          {!loading &&
            (user ? (
              <Link
                href="/dashboard"
                className={`rounded-full border border-[#d9a441]/60 px-4 py-1.5 text-[#d9a441] transition-colors hover:bg-[#d9a441] hover:text-[#0d0e0e] ${focus}`}
              >
                Dashboard
              </Link>
            ) : (
              <Link
                href="/login"
                className={`rounded-full border border-[#d9a441]/60 px-4 py-1.5 text-[#d9a441] transition-colors hover:bg-[#d9a441] hover:text-[#0d0e0e] ${focus}`}
              >
                Login
              </Link>
            ))}
        </div>
      </nav>
    </header>
  );
}