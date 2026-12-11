"use client";

import { PRODUCTS } from "@/data/products";

interface FizzoraProductsProps {
  activeProductIndex: number;
  onSelectProduct: (index: number) => void;
  onAddToCart: (index: number) => void;
}

export function FizzoraProducts({
  activeProductIndex,
  onSelectProduct,
  onAddToCart,
}: FizzoraProductsProps) {
  const active = PRODUCTS[activeProductIndex] ?? PRODUCTS[0];

  return (
    <section
      id="products"
      className="min-h-[120svh] flex items-center px-5 sm:px-10 lg:px-14 py-24"
    >
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Flavour/Product Switcher */}
        <div className="lg:col-span-6 space-y-6 pointer-auto">
          <div>
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[#22C55E]">
              02 · Eight Ways to Clean
            </div>
            <h2 className="font-display uppercase leading-[0.88] text-[clamp(3.2rem,8vw,6.8rem)] text-[#F4F7FB] mt-2">
              PICK YOUR
              <br />
              CLEANER.
            </h2>
          </div>

          {/* 8 Product Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PRODUCTS.map((p, idx) => {
              const isSelected = idx === activeProductIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectProduct(idx)}
                  className={`px-3 py-2.5 rounded-xl text-left border transition-all text-xs font-semibold uppercase tracking-wider ${
                    isSelected
                      ? "bg-[#16A34A] border-[#22C55E] text-white"
                      : "bg-[#020C06]/75 border-white/15 text-[#F4F7FB]/75 hover:border-white/40 hover:text-white"
                  }`}
                >
                  <span className="block text-[10px] opacity-70">
                    0{idx + 1}
                  </span>
                  <span className="block mt-0.5 truncate">{p.shortName}</span>
                </button>
              );
            })}
          </div>

          {/* Active Product Details Card */}
          <div className="rounded-2xl bg-[#020C06]/85 border border-white/15 p-6 space-y-4 backdrop-blur-md">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em]">
              <span className="text-[#22C55E] font-semibold">
                {active.category}
              </span>
              <span className="text-[#F4F7FB]/60">{active.sizes[0]} – {active.sizes[active.sizes.length - 1]}</span>
            </div>

            <div>
              <h3 className="font-display uppercase text-3xl sm:text-4xl text-[#F4F7FB]">
                {active.name}
              </h3>
              <p className="text-sm text-[#22C55E] font-medium mt-1">
                {active.tagline}
              </p>
            </div>

            <p className="text-sm text-[#F4F7FB]/75 leading-relaxed">
              {active.desc}
            </p>

            <ul className="space-y-1.5 text-xs sm:text-sm text-[#F4F7FB]/85">
              {active.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="text-[#22C55E] font-bold">✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onAddToCart(activeProductIndex)}
                className="px-6 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold tracking-[0.15em] uppercase transition-colors"
              >
                Add to Cart +
              </button>
              <a
                href="#finale"
                className="px-5 py-3 rounded-full border border-white/25 hover:border-white text-[#F4F7FB] text-xs font-semibold tracking-[0.15em] uppercase transition-colors"
              >
                Bulk Quote
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Open space for interactive 3D Bottle */}
        <div className="lg:col-span-6 h-[320px] sm:h-[420px] lg:h-[520px] flex items-end justify-end pointer-events-none">
          <div className="px-3.5 py-1.5 rounded-full border border-white/15 bg-[#020C06]/70 text-xs text-[#F4F7FB]/80">
            Drag 3D bottle to rotate 360°
          </div>
        </div>
      </div>
    </section>
  );
}
