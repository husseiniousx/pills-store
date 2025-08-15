"use client";

import { useCart } from "@/lib/cart-context";
import { useRouter } from "next/navigation";
import { useState } from "react";

type CheckoutForm = {
  fullName: string;
  line1: string;
  city: string;
  zip: string;
  country: string;
  phone: string;
};

const FIELDS: [keyof CheckoutForm, string][] = [
  ["fullName", "Full name"],
  ["line1", "Address line"],
  ["city", "City"],
  ["zip", "ZIP/Postal code"],
  ["country", "Country"],
  ["phone", "Phone"],
];

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();

  const [form, setForm] = useState<CheckoutForm>({
    fullName: "",
    line1: "",
    city: "",
    zip: "",
    country: "",
    phone: "",
  });

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (items.length === 0) return;
    // TODO: call /api/checkout -> Stripe; this is a demo flow
    clear();
    router.push("/");
    alert("Order placed (demo). We'll wire Stripe next.");
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-4 text-2xl font-bold">Checkout</h1>
      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border bg-white p-6">
        {FIELDS.map(([key, label]) => (
          <div key={key}>
            <label htmlFor={key} className="block text-sm font-medium">
              {label}
            </label>
            <input
              id={key}
              name={key}
              required
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="mt-1 w-full rounded-xl border px-4 py-2"
            />
          </div>
        ))}

        <button
          type="submit"
          className="w-full rounded-xl bg-black px-4 py-3 font-medium text-white"
          disabled={items.length === 0}
          aria-disabled={items.length === 0}
        >
          Pay ${subtotal.toFixed(2)} (Demo)
        </button>
      </form>
    </div>
  );
}
