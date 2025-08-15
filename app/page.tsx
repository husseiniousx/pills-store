"use client";

import { PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { useMemo, useState } from "react";

export default function ShopPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("all");

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(PRODUCTS.map(p => p.category)))],
    []
  );

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat = cat === "all" || p.category === cat;
      const text = (p.name + " " + p.brand + " " + (p.strength || "")).toLowerCase();
      const matchText = text.includes(q.toLowerCase());
      return matchCat && matchText;
    });
  }, [q, cat]);

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Shop</h1>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search products..."
          className="w-full rounded-xl border px-4 py-2"
        />
        <select
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          className="w-full sm:w-60 rounded-xl border px-4 py-2"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {filtered.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
    </div>
  );
}
