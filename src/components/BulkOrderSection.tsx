"use client";

import { useState } from "react";
import { COMPANY_INFO, PRODUCTS } from "@/data/products";

interface BulkOrderSectionProps {
  quantities: number[];
  onUpdateQty: (index: number, delta: number) => void;
  onResetQuotes: () => void;
  onNotify: (msg: string) => void;
}

export function BulkOrderSection({
  quantities,
  onUpdateQty,
  onResetQuotes,
  onNotify,
}: BulkOrderSectionProps) {
  const [buyerName, setBuyerName] = useState("");
  const [buyerCity, setBuyerCity] = useState("");
  const [buyerType, setBuyerType] = useState("Retail / Household");

  const totalUnits = quantities.reduce((sum, q) => sum + q, 0);

  const handleSendWhatsApp = () => {
    const selectedLines: string[] = [];
    PRODUCTS.forEach((p, idx) => {
      if (quantities[idx] > 0) {
        selectedLines.push(`• ${p.name}: ${quantities[idx]} units/cases`);
      }
    });

    if (selectedLines.length === 0) {
      onNotify("Please select quantity for at least 1 product first.");
      return;
    }

    const message = [
      "*ULTRAWASH+ Direct Manufacturer Order Enquiry*",
      `Name/Shop: ${buyerName.trim() || "Valued Customer"}`,
      `City/Area: ${buyerCity.trim() || "Not specified"}`,
      `Category: ${buyerType}`,
      "",
      "*Selected Products:*",
      ...selectedLines,
      "",
      "Please share direct factory quotation.",
    ].join("\n");

    const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="bulk-order" className="py-20 px-4 sm:px-8 lg:px-12 relative">
      <div className="w-full max-w-[1720px] mx-auto">
        <div className="surface-dark rounded-2xl p-6 sm:p-10 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4ADE80]">
                Direct Order &amp; Enquiry
              </span>
              <h2 className="font-bold text-3xl sm:text-4xl mt-1">
                Build Your Order or Bulk Quote
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-1.5 max-w-2xl">
                Choose quantities for your home, kirana store, hotel, or office
                and send your list directly to{" "}
                <strong className="text-white">
                  {COMPANY_INFO.proprietor}
                </strong>{" "}
                on WhatsApp.
              </p>
            </div>
            <div className="bg-white text-[#06152D] rounded-xl p-4 shrink-0">
              <div className="text-xs font-semibold text-[#16A34A]">
                Wholesale &amp; Retail
              </div>
              <div className="font-bold text-base mt-0.5">
                Direct Factory Supply
              </div>
              <div className="text-xs text-slate-600">
                Ghaziabad &amp; Delhi-NCR
              </div>
            </div>
          </div>

          {/* 8 Product Quantity Selector Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
            {PRODUCTS.map((p, idx) => (
              <div
                key={p.id}
                className="rounded-xl bg-white/5 border border-white/10 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="text-xs font-medium text-slate-400">
                    {p.category}
                  </span>
                  <h4 className="font-bold text-base text-white mt-0.5">
                    {p.name}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {p.sizes.join(" • ")}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <span className="text-xs text-slate-300">Qty</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Decrease ${p.name} quantity`}
                      onClick={() => onUpdateQty(idx, -1)}
                      className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors"
                    >
                      -
                    </button>
                    <span className="w-7 text-center font-semibold text-sm text-white">
                      {quantities[idx]}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${p.name} quantity`}
                      onClick={() => onUpdateQty(idx, 1)}
                      className="w-8 h-8 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Customer Info + Submit Bar */}
          <div className="bg-white/5 rounded-xl p-5 border border-white/10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
              <input
                type="text"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="Your Name / Shop Name"
                className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#16A34A]"
              />
              <input
                type="text"
                value={buyerCity}
                onChange={(e) => setBuyerCity(e.target.value)}
                placeholder="City / Area (e.g. Ghaziabad)"
                className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#16A34A]"
              />
              <select
                value={buyerType}
                onChange={(e) => setBuyerType(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-[#0D2B6B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#16A34A]"
              >
                <option value="Retail / Household">Home / Retail</option>
                <option value="Wholesale / Distributor">
                  Distributor / Bulk
                </option>
                <option value="Commercial / Hospital / Hotel">
                  Commercial / Institution
                </option>
              </select>
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-3">
              <div className="text-right">
                <div className="text-xs text-slate-400">Selected</div>
                <div className="font-bold text-xl text-[#4ADE80]">
                  {totalUnits} Units
                </div>
              </div>
              {totalUnits > 0 && (
                <button
                  type="button"
                  onClick={onResetQuotes}
                  className="px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium text-slate-200 transition-colors"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm transition-colors"
              >
                Send on WhatsApp →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
