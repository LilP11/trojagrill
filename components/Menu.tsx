"use client";
import { useState } from "react";

type MenuItem = {
  name: string;
  description?: string;
  price: string;
};

type Category = {
  id: string;
  label: string;
  items: MenuItem[];
};

const categories: Category[] = [
  {
    id: "doener",
    label: "Döner",
    items: [
      { name: "Döner Sandwich", price: "9,00 €" },
      { name: "Döner Dürüm", price: "10,00 €" },
      { name: "Döner Box", description: "Mit Pommes frites", price: "9,00 €" },
      { name: "Döner Teller mit Reis", price: "14,00 €" },
      { name: "Döner Teller mit Pommes", price: "14,00 €" },
      { name: "Iskender Kebap", description: "Mit Joghurt & Butter", price: "14,00 €" },
      {
        name: "Döner Teller Spezial",
        description: "Mit extra Fleisch & Käse",
        price: "16,00 €",
      },
    ],
  },
  {
    id: "lahmacun",
    label: "Lahmacun & Pide",
    items: [
      { name: "Lahmacun", description: "Mit Salat & Sauce", price: "6,00 €" },
      { name: "Lahmacun mit Dönerfleisch", price: "10,00 €" },
      {
        name: "Lahmacun Spezial",
        description: "Extra Fleisch & Käse",
        price: "11,50 €",
      },
      { name: "Pide mit Hackfleisch, Ei & Käse", price: "10,50 €" },
      { name: "Pide mit Sucuk, Ei & Käse", price: "10,50 €" },
      { name: "Pide mit Dönerfleisch & Käse", price: "10,50 €" },
      { name: "Pide mit Weichkäse & Tomaten", price: "10,00 €" },
    ],
  },
  {
    id: "vegetarisch",
    label: "Vegetarisch",
    items: [
      { name: "Falafel Sandwich", price: "7,50 €" },
      { name: "Falafel Dürüm", price: "8,00 €" },
      { name: "Falafel Teller", description: "Mit Beilage", price: "10,50 €" },
      { name: "Vegetarisches Sandwich", description: "Mit Käse", price: "7,00 €" },
      { name: "Veggie Teller", description: "Mit Beilage", price: "9,50 €" },
    ],
  },
  {
    id: "salate",
    label: "Salate",
    items: [
      { name: "Troja Salat", description: "Mit Dönerfleisch", price: "12,50 €" },
      { name: "Gemischter Salat", price: "6,50 €" },
      { name: "Thunfisch Salat", price: "8,00 €" },
      { name: "Bauern Salat", description: "Mit Käse & Gemüse", price: "8,00 €" },
      { name: "Beilagensalat", price: "5,00 €" },
    ],
  },
  {
    id: "getraenke",
    label: "Getränke",
    items: [
      { name: "Ayran", description: "0,25 l", price: "2,00 €" },
      { name: "Coca-Cola / Fanta / Sprite", description: "0,33 l", price: "2,75 €" },
      { name: "Uludağ", description: "0,33 l", price: "2,75 €" },
      { name: "Eistee", description: "0,33 l", price: "2,75 €" },
      { name: "Wasser", description: "0,33 l", price: "1,75 €" },
      { name: "Red Bull", description: "0,25 l", price: "3,00 €" },
      { name: "Bier", description: "0,5 l", price: "2,50 €" },
    ],
  },
];

export default function Menu() {
  const [active, setActive] = useState("doener");
  const current = categories.find((c) => c.id === active)!;

  return (
    <section id="menu" className="py-28 bg-[#0D0D0D]">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.5em] uppercase text-[#C9A84C] mb-4">Unsere</p>
          <h2 className="font-serif text-5xl font-bold text-[#F0EDE8] mb-5">Speisekarte</h2>
          <div className="flex items-center justify-center gap-5">
            <div className="h-px w-16 bg-[#C9A84C]/30" />
            <svg className="w-3 h-3 text-[#C9A84C]" viewBox="0 0 12 12" fill="currentColor">
              <path d="M6 0l1.5 4.5H12L8.25 7.5 9.75 12 6 9 2.25 12 3.75 7.5 0 4.5h4.5z" />
            </svg>
            <div className="h-px w-16 bg-[#C9A84C]/30" />
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`px-5 py-2 text-[10px] tracking-[0.25em] uppercase font-medium transition-all duration-200 border ${
                active === id
                  ? "bg-[#C9A84C] text-[#0D0D0D] border-[#C9A84C]"
                  : "border-[#C9A84C]/25 text-[#F0EDE8]/50 hover:border-[#C9A84C]/60 hover:text-[#F0EDE8]/80"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Items grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#C9A84C]/8 border border-[#C9A84C]/8">
          {current.items.map((item, i) => (
            <div
              key={i}
              className="bg-[#0D0D0D] p-6 flex justify-between items-start gap-4 hover:bg-[#141414] transition-colors duration-150 group"
            >
              <div className="min-w-0">
                <h3 className="font-serif text-[#F0EDE8] font-medium text-base group-hover:text-[#E8C978] transition-colors duration-150">
                  {item.name}
                </h3>
                {item.description && (
                  <p className="text-xs text-[#F0EDE8]/35 mt-0.5">{item.description}</p>
                )}
              </div>
              <span className="text-[#C9A84C] font-medium text-sm whitespace-nowrap mt-0.5 shrink-0">
                {item.price}
              </span>
            </div>
          ))}
        </div>

        <p className="text-center text-[#F0EDE8]/25 text-[10px] mt-8 tracking-wide">
          Alle Preise inkl. MwSt. · Änderungen vorbehalten
        </p>
      </div>
    </section>
  );
}
