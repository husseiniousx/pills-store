import { Product } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    sku: "PARA-500",
    slug: "paracetamol-500mg-24-tabs",
    name: "Paracetamol 500 mg (24 tablets)",
    brand: "HealthCare",
    form: "tablet",
    strength: "500 mg",
    category: "Pain Relief",
    price: 3.5,
    stock: 120,
    images: ["/paracetamol.png"],
    description:
      "Paracetamol helps relieve mild to moderate pain and reduce fever.",
    ingredients: ["Paracetamol (Acetaminophen) 500 mg"],
    warnings:
      "Do not exceed the stated dose. Not for prolonged use without medical advice.",
  },
  {
    id: "p2",
    sku: "IBU-200",
    slug: "ibuprofen-200mg-20-tabs",
    name: "Ibuprofen 200 mg (20 tablets)",
    brand: "MediCore",
    form: "tablet",
    strength: "200 mg",
    category: "Pain Relief",
    price: 4.2,
    stock: 80,
    images: ["/ibuprofen.png"],
    description:
      "Ibuprofen is an NSAID for pain relief and inflammation reduction.",
    ingredients: ["Ibuprofen 200 mg"],
    warnings:
      "Avoid if you have stomach ulcers or are allergic to NSAIDs. Consult a doctor if pregnant.",
  },
  {
    id: "p3",
    sku: "VITC-1000",
    slug: "vitamin-c-1000mg-60-caps",
    name: "Vitamin C 1000 mg (60 capsules)",
    brand: "NutriPlus",
    form: "capsule",
    strength: "1000 mg",
    category: "Vitamins",
    price: 7.9,
    stock: 60,
    images: ["/vitc.png"],
    description:
      "High-strength Vitamin C to support immune system and antioxidant defenses.",
    ingredients: ["Ascorbic Acid (Vitamin C) 1000 mg"],
    warnings:
      "Do not exceed recommended daily dose. Food supplements are not a substitute for a varied diet.",
  },
  {
    id: "p4",
    sku: "BAND-10",
    slug: "adhesive-bandages-10-pack",
    name: "Adhesive Bandages (10 pack)",
    brand: "SafeCare",
    form: "bandage",
    category: "First Aid",
    price: 2.1,
    stock: 200,
    images: ["/bandage.png"],
    description:
      "Breathable, skin-friendly adhesive bandages for minor cuts and scrapes.",
  },
];
