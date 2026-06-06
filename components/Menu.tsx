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
      { name: "Döner Sandwich", description: "mit Salat und Sauce", price: "9,00 €" },
      { name: "Döner Dürüm", description: "frisch gerollt", price: "10,00 €" },
      { name: "Döner Box", description: "mit Pommes frites", price: "9,00 €" },
      { name: "Döner Teller mit Reis", price: "14,00 €" },
      { name: "Döner Teller mit Pommes", price: "14,00 €" },
      { name: "Iskender Kebap", description: "mit Joghurt und Butter", price: "14,00 €" },
      { name: "Döner Teller Spezial", description: "extra Fleisch und Käse", price: "16,00 €" },
    ],
  },
  {
    id: "pide",
    label: "Lahmacun & Pide",
    items: [
      { name: "Lahmacun", description: "mit Salat und Sauce", price: "6,00 €" },
      { name: "Lahmacun mit Dönerfleisch", price: "10,00 €" },
      { name: "Lahmacun Spezial", description: "extra Fleisch und Käse", price: "11,50 €" },
      { name: "Pide mit Hackfleisch, Ei und Käse", price: "10,50 €" },
      { name: "Pide mit Sucuk, Ei und Käse", price: "10,50 €" },
      { name: "Pide mit Dönerfleisch und Käse", price: "10,50 €" },
      { name: "Pide mit Weichkäse und Tomaten", price: "10,00 €" },
    ],
  },
  {
    id: "veggie",
    label: "Vegetarisch",
    items: [
      { name: "Falafel Sandwich", price: "7,50 €" },
      { name: "Falafel Dürüm", price: "8,00 €" },
      { name: "Falafel Teller", description: "mit Beilage", price: "10,50 €" },
      { name: "Vegetarisches Sandwich", description: "mit Käse", price: "7,00 €" },
      { name: "Veggie Teller", description: "mit Beilage", price: "9,50 €" },
    ],
  },
  {
    id: "drinks",
    label: "Getränke",
    items: [
      { name: "Ayran", description: "0,25 l", price: "2,00 €" },
      { name: "Softdrinks", description: "Coca-Cola, Fanta oder Sprite · 0,33 l", price: "2,75 €" },
      { name: "Uludağ", description: "0,33 l", price: "2,75 €" },
      { name: "Eistee", description: "0,33 l", price: "2,75 €" },
      { name: "Wasser", description: "0,33 l", price: "1,75 €" },
      { name: "Red Bull", description: "0,25 l", price: "3,00 €" },
    ],
  },
];

export default function Menu() {
  const [active, setActive] = useState(categories[0].id);
  const current = categories.find((category) => category.id === active) ?? categories[0];

  return (
    <section id="menu" className="bg-stone-100 py-24 text-stone-950 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-amber-700">
              Speisekarte
            </p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl font-black leading-tight sm:text-6xl">
              Favoriten für Mittag, Abend und alles dazwischen.
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-stone-600">
            Die Preise sind übersichtlich, die Auswahl ist bewusst klar. Wählen Sie Ihre
            Kategorie und bestellen Sie direkt im Restaurant oder telefonisch.
          </p>
        </div>

        <div className="mt-10 flex gap-2 overflow-x-auto pb-2">
          {categories.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`shrink-0 rounded-full px-5 py-3 text-xs font-black uppercase tracking-[0.14em] transition ${
                active === id
                  ? "bg-stone-950 text-amber-200"
                  : "bg-white text-stone-600 hover:bg-amber-200 hover:text-stone-950"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {current.items.map((item) => (
            <div
              key={`${current.id}-${item.name}`}
              className="flex min-h-28 items-start justify-between gap-6 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200"
            >
              <div>
                <h3 className="font-serif text-xl font-bold text-stone-950">{item.name}</h3>
                {item.description && (
                  <p className="mt-2 text-sm leading-6 text-stone-500">{item.description}</p>
                )}
              </div>
              <span className="shrink-0 rounded-full bg-amber-100 px-4 py-2 text-sm font-black text-stone-950">
                {item.price}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs font-medium text-stone-500">
          Alle Preise inkl. MwSt. Änderungen vorbehalten.
        </p>
      </div>
    </section>
  );
}
