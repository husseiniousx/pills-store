"use client";

import { useCart } from "@/lib/cart-context";
import Link from "next/link";

export default function CartPage() {
  const { items, setQty, remove, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="text-center">
        <h1 className="mb-2 text-2xl font-bold">Your cart is empty</h1>
        <Link href="/shop" className="text-emerald-700 underline">Go to shop</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 md:grid-cols-[1fr,360px]">
      <div className="space-y-4">
        {items.map(({ product, qty }) => (
          <div key={product.id} className="flex items-center gap-4 rounded-2xl border bg-white p-4">
            <img src={product.images?.[0] || "/placeholder.png"} className="h-20 w-20 rounded-lg object-contain bg-zinc-100" />
            <div className="flex-1">
              <div className="font-medium">{product.name}</div>
              <div className="text-sm text-zinc-500">{product.brand}</div>
              <div className="mt-1 font-semibold">${product.price.toFixed(2)}</div>
            </div>
            <input
              type="number"
              min={1}
              max={product.stock}
              value={qty}
              onChange={(e) => setQty(product.id, parseInt(e.target.value) || 1)}
              className="w-20 rounded-xl border px-3 py-2"
            />
            <button onClick={() => remove(product.id)} className="rounded-xl border px-3 py-2">Remove</button>
          </div>
        ))}
      </div>

      <aside className="h-fit rounded-2xl border bg-white p-6">
        <h2 className="mb-4 text-xl font-semibold">Order summary</h2>
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="font-medium">${subtotal.toFixed(2)}</span>
        </div>
        <div className="mt-1 flex justify-between text-sm text-zinc-500">
          <span>Shipping</span>
          <span>Calculated at checkout</span>
        </div>
        <Link href="/checkout" className="mt-5 block w-full rounded-xl bg-black px-4 py-3 text-center font-medium text-white">
          Proceed to checkout
        </Link>
      </aside>
    </div>
  );
}
