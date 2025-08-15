"use client";

import { PRODUCTS } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import { useState } from "react";

export default function ProductPage() {
  const params = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === params.slug);
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) return notFound();

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="rounded-2xl border bg-white p-6">
        <img
          src={product.images?.[0] || "/placeholder.png"}
          alt={product.name}
          className="h-72 w-full rounded-xl object-contain bg-zinc-100"
        />
      </div>

      <div>
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <div className="text-zinc-500">{product.brand} • {product.form}{product.strength ? ` • ${product.strength}` : ""}</div>
        <div className="mt-3 text-2xl font-semibold">${product.price.toFixed(2)}</div>

        <div className="mt-4 flex items-center gap-3">
          <input
            type="number"
            min={1}
            max={product.stock}
            value={qty}
            onChange={(e) => setQty(parseInt(e.target.value) || 1)}
            className="w-24 rounded-xl border px-3 py-2"
          />
          <button
            onClick={() => add(product, qty)}
            className="rounded-xl bg-black px-5 py-2 text-white disabled:opacity-50"
            disabled={product.stock <= 0}
          >
            Add to cart
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <section>
            <h3 className="font-semibold">Description</h3>
            <p className="text-sm text-zinc-700">{product.description}</p>
          </section>
          {product.ingredients && (
            <section>
              <h3 className="font-semibold">Ingredients</h3>
              <ul className="list-disc pl-6 text-sm text-zinc-700">
                {product.ingredients.map((g) => <li key={g}>{g}</li>)}
              </ul>
            </section>
          )}
          {product.warnings && (
            <section className="rounded-xl bg-amber-50 p-4 text-amber-900">
              <h3 className="font-semibold">Warnings</h3>
              <p className="text-sm">{product.warnings}</p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
