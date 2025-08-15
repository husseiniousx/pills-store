"use client";

import { Product } from "@/lib/types";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();

  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm transition hover:shadow-md">
      <Link href={`/product/${p.slug}`}>
        <img
          src={p.images?.[0] || "/placeholder.png"}
          alt={p.name}
          className="h-40 w-full rounded-xl object-contain bg-zinc-100"
        />
        <div className="mt-3 line-clamp-1 font-medium">{p.name}</div>
      </Link>
      <div className="text-sm text-zinc-500">{p.brand}</div>
      <div className="mt-1 font-semibold">${p.price.toFixed(2)}</div>
      <button
        onClick={() => add(p, 1)}
        className="mt-3 w-full rounded-xl bg-black px-4 py-2 text-white disabled:opacity-50"
        disabled={p.stock <= 0}
      >
        {p.stock > 0 ? "Add to cart" : "Out of stock"}
      </button>
    </div>
  );
}
