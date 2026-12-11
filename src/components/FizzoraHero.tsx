"use client";

import { COMPANY_INFO, PRODUCTS } from "@/data/products";

interface FizzoraHeroProps {
  activeProductIndex: number;
}

export function FizzoraHero({ activeProductIndex }: FizzoraHeroProps) {
  const active = PRODUCTS[activeProductIndex] ?? PRODUCTS[0];

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-between pt-28 pb-10 sm:pb-14 px-5 sm:px-10 lg:px-14"
    >
      {/* Top Eyebrow */}
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#F4F7FB]/80">
          <span className="w-2.5 h-2.5 rounded-full border-2 border-[#22C55E]" />
          <span>
            Direct Manufacturer · No.0{activeProductIndex + 1}{" "}
            {active.name.toUpperCase()}
          </span>
        </div>

        {/* Circular Rotating Stamp Badge (4° / 99.9% style) */}
        <div className="hidden md:flex relative w-24 h-24 items-center justify-center">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full stamp-spin text-[#F4F7FB]/70"
          >
            <defs>
              <path
                id="stampCircle"
                d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
              />
            </defs>
            <text className="text-[9.2px] fill-current tracking-[0.24em] uppercase font-semibold">
              <textPath href="#stampCircle">
                DIRECT FACTORY · GHAZIABAD ·
              </textPath>
            </text>
          </svg>
          <div className="absolute w-11 h-11 rounded-full bg-[#16A34A] flex items-center justify-center font-display text-base text-white">
            99.9%
          </div>
        </div>
      </div>

      {/* Giant Stacked Anton Headline */}
      <div className="my-auto py-8 max-w-4xl">
        <h1 className="font-display uppercase leading-[0.86] text-[clamp(4.2rem,12.5vw,12.5rem)] tracking-tight text-[#F4F7FB]">
          POWERFUL
          <br />
          <span className="text-[#22C55E]">CLEANING.</span>
        </h1>
      </div>

      {/* Bottom Row: Subcopy Left + Pill CTAs Right */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <p className="max-w-md text-sm sm:text-base text-[#F4F7FB]/75 leading-relaxed">
          <strong className="text-[#F4F7FB] font-semibold">
            {COMPANY_INFO.subMotto}.
          </strong>{" "}
          Made at our Govindpuram, Ghaziabad unit — 8 everyday home, kitchen,
          laundry, and vehicle cleaning essentials.
        </p>

        <div className="flex flex-wrap items-center gap-3 pointer-auto">
          <a
            href="#finale"
            className="px-6 py-3.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase transition-colors"
          >
            Build Bulk Order
          </a>
          <a
            href="#products"
            className="px-6 py-3.5 rounded-full border border-white/25 hover:border-white text-[#F4F7FB] text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase transition-colors"
          >
            See 8 Products ↓
          </a>
        </div>
      </div>
    </section>
  );
}
