"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart-context";

export default function Navbar() {
  const { count } = useCart();
  const pathname = usePathname();

  const LinkItem = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      className={`px-3 py-2 rounded-xl ${pathname === href ? "bg-white/10" : "hover:bg-white/10"}`}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b bg-black/90 text-white backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-bold text-xl">PillsStore</Link>
        <nav className="flex items-center gap-2">
          <LinkItem href="/" label="Home" />
          <LinkItem href="/shop" label="Shop" />
          <Link href="/cart" className="ml-2 rounded-xl bg-white px-3 py-2 text-black">
            Cart ({count})
          </Link>
        </nav>
      </div>
    </header>
  );
}
