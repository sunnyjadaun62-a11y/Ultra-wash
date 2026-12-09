"use client";

import { useState } from "react";
import { COMPANY_INFO, TESTIMONIALS } from "@/data/products";

const QUALITY_CHECKPOINTS = [
  {
    title: "Consistent Batch Quality",
    desc: "Every batch is checked for thickness, cleaning strength, and safe pH balance.",
  },
  {
    title: "Retail & Bulk Packaging",
    desc: "Sturdy leak-proof bottles and cans from 250 ml retail packs up to 20 Litre drums.",
  },
  {
    title: "Direct Factory Rates",
    desc: "Better pricing for households, kirana stores, hotels, and distributors with no middlemen.",
  },
  {
    title: "Fast Local Dispatch",
    desc: "Same-day pickup or timely supply across Ghaziabad, Noida, and Delhi-NCR.",
  },
];

export function ManufacturingTrustSection() {
  const [unitImgFailed, setUnitImgFailed] = useState(false);

  const unitImgSrc = unitImgFailed
    ? "https://placehold.co/900x700/0D2B6B/FFFFFF?text=ULTRAWASH%2B+Ghaziabad+Unit"
    : "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85";

  return (
    <section id="manufacturing-trust" className="py-20 px-4 sm:px-8 lg:px-12 relative">
      <div className="w-full max-w-[1720px] mx-auto space-y-8">
        {/* Direct Manufacturing Unit Banner */}
        <div className="surface-dark rounded-2xl p-6 sm:p-10 text-white border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 relative h-72 sm:h-80 rounded-xl overflow-hidden border border-white/10">
            <img
              src={unitImgSrc}
              onError={() => setUnitImgFailed(true)}
              alt="ULTRAWASH+ Manufacturing Unit"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06152D]/90 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 bg-[#06152D]/90 rounded-lg p-3 border border-white/10">
              <div className="text-[11px] font-semibold text-[#4ADE80]">
                Manufacturing Unit
              </div>
              <div className="font-medium text-xs sm:text-sm text-white mt-0.5">
                {COMPANY_INFO.addressLine1} {COMPANY_INFO.addressLine2}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4ADE80]">
              In-House Production
            </span>
            <h2 className="font-bold text-3xl sm:text-4xl leading-tight">
              Made in Ghaziabad, Supplied Directly
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Managed by{" "}
              <strong className="text-white">{COMPANY_INFO.proprietor}</strong>,
              our Govindpuram unit manufactures and packs all 8 ULTRAWASH+
              products in-house—ensuring dependable quality for families and
              fair margins for local retailers.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {QUALITY_CHECKPOINTS.map((item) => (
                <div
                  key={item.title}
                  className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-md bg-[#16A34A]/20 text-[#4ADE80] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    ✓
                  </span>
                  <div>
                    <div className="font-semibold text-sm text-white">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Customer & Dealer Feedback */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="surface-dark rounded-2xl p-6 text-white border border-white/10 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-amber-400 text-xs tracking-wider">
                    ★★★★★
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">
                    {t.badge}
                  </span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {t.quote}
                </p>
              </div>
              <div className="pt-3 border-t border-white/10 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#0D2B6B] flex items-center justify-center font-semibold text-xs text-white">
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-sm text-white">
                    {t.name}
                  </div>
                  <div className="text-xs text-slate-400">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
