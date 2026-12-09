"use client";

import { useState } from "react";
import { PRODUCTS, COMPANY_INFO } from "@/data/products";
import { Interactive3DBottle } from "@/components/Interactive3DBottle";

interface ProductStudioSectionProps {
  activeProductIndex: number;
  onSelectProduct: (index: number) => void;
  onQuickAddQuote: (index: number) => void;
}

export function ProductStudioSection({
  activeProductIndex,
  onSelectProduct,
  onQuickAddQuote,
}: ProductStudioSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const activeProduct = PRODUCTS[activeProductIndex] ?? PRODUCTS[0];

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const getProductImageSrc = (id: string, url: string, shortName: string) => {
    if (failedImages[id]) {
      return `https://placehold.co/900x450/0D2B6B/FFFFFF?text=ULTRAWASH%2B+${encodeURIComponent(
        shortName
      )}`;
    }
    return url;
  };

  const waText = encodeURIComponent(
    `Hello ULTRAWASH+, I am interested in ordering *${
      activeProduct.name
    }* (${activeProduct.sizes.join(", ")}). Please share price & availability.`
  );

  return (
    <section
      id="products"
      className="py-20 px-4 sm:px-8 lg:px-12 bg-[#06152D] text-white"
    >
      <div className="w-full max-w-[1720px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4ADE80]">
              All 8 Formulations
            </span>
            <h2 className="font-bold text-3xl sm:text-4xl mt-1">
              ULTRAWASH+ Product Range
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
              Select any product to inspect details, pack sizes, or add directly
              to your WhatsApp quote.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRODUCTS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectProduct(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors border ${
                  idx === activeProductIndex
                    ? "bg-[#16A34A] border-[#16A34A] text-white"
                    : "bg-white/5 border-white/10 text-slate-200 hover:bg-white/10"
                }`}
              >
                {p.shortName}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Product Spotlight */}
        <div className="surface-dark rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          <div className="lg:col-span-5">
            <Interactive3DBottle activeProductIndex={activeProductIndex} />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4ADE80]">
                {activeProduct.category}
              </span>
              <span className="text-xs text-slate-400">
                {activeProductIndex + 1} / {PRODUCTS.length}
              </span>
            </div>

            <div>
              <h3 className="font-bold text-2xl sm:text-3xl text-white">
                ULTRAWASH+ {activeProduct.name}
              </h3>
              <p className="text-slate-300 font-medium text-sm sm:text-base mt-1">
                {activeProduct.tagline}
              </p>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {activeProduct.desc}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-200">
              {activeProduct.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <span className="text-[#4ADE80] font-bold">✓</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {activeProduct.sizes.map((size) => (
                <span
                  key={size}
                  className="px-3 py-1 rounded-lg bg-white/10 text-xs font-medium"
                >
                  {size}
                </span>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm transition-colors"
              >
                Order on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => onQuickAddQuote(activeProductIndex)}
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors"
              >
                + Add to Bulk Quote
              </button>
              <a
                href="#hero"
                onClick={() => onSelectProduct(activeProductIndex)}
                className="px-5 py-3 rounded-xl border border-white/15 hover:bg-white/10 text-white font-medium text-sm transition-colors"
              >
                View in Hero Slider ↑
              </a>
            </div>
          </div>
        </div>

        {/* Complete 8-Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRODUCTS.map((p, idx) => (
            <div
              key={p.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectProduct(idx)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProduct(idx);
                }
              }}
              className={`cursor-pointer rounded-2xl border overflow-hidden transition-colors flex flex-col justify-between text-left ${
                idx === activeProductIndex
                  ? "bg-[#0D2B6B]/60 border-[#16A34A]"
                  : "surface-card hover:bg-white/10"
              }`}
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={getProductImageSrc(
                    `card-${p.id}`,
                    p.actionImage,
                    p.shortName
                  )}
                  onError={() => handleImageError(`card-${p.id}`)}
                  alt={`ULTRAWASH+ ${p.name}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06152D]/85 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#06152D]/85 text-xs font-semibold text-white">
                  {p.category}
                </span>
              </div>
              <div className="p-4 text-white space-y-1.5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-base">
                    ULTRAWASH+ {p.name}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                    {p.tagline}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span>
                    {p.sizes[0]} – {p.sizes[p.sizes.length - 1]}
                  </span>
                  <span className="text-[#4ADE80] font-medium">Select →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
