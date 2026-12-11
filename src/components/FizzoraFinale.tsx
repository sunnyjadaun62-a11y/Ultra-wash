"use client";

import { useState } from "react";
import { COMPANY_INFO, PRODUCTS, TESTIMONIALS } from "@/data/products";

const MARQUEE_TEXT =
  "DIRECT FACTORY · GHAZIABAD · 8 FORMULATIONS · RETAIL & 20L BULK · SAAF SAFAI BEHTAR ZINDAGI · ";

interface FizzoraFinaleProps {
  quantities: number[];
  onUpdateQty: (idx: number, delta: number) => void;
  onAddCombo: () => void;
  onResetQuotes: () => void;
  onNotify: (msg: string) => void;
}

export function FizzoraFinale({
  quantities,
  onUpdateQty,
  onAddCombo,
  onResetQuotes,
  onNotify,
}: FizzoraFinaleProps) {
  const [buyerName, setBuyerName] = useState("");
  const [buyerCity, setBuyerCity] = useState("");
  const [buyerType, setBuyerType] = useState("Retail / Household");

  const totalUnits = quantities.reduce((s, q) => s + q, 0);

  const handleSendWhatsApp = () => {
    const selectedLines: string[] = [];
    PRODUCTS.forEach((p, idx) => {
      if (quantities[idx] > 0) {
        selectedLines.push(`• ${p.name}: ${quantities[idx]} units/cases`);
      }
    });

    if (selectedLines.length === 0) {
      onNotify("Add at least 1 product to your cart first.");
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
    <section id="finale" className="relative pt-16 pb-14 bg-[#020C06]/90 border-t border-white/15">
      {/* Scrolling Marquee */}
      <div className="overflow-hidden border-y border-white/15 py-4 mb-20">
        <div className="marquee-track font-display text-2xl sm:text-3xl tracking-wider uppercase text-[#F4F7FB]/80">
          <span>{MARQUEE_TEXT}</span>
          <span>{MARQUEE_TEXT}</span>
          <span>{MARQUEE_TEXT}</span>
          <span>{MARQUEE_TEXT}</span>
        </div>
      </div>

      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-14 space-y-20">
        {/* Grab a Pack Headline + 3 Tier Cards */}
        <div className="space-y-10">
          <div>
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[#22C55E]">
              Get It Direct
            </div>
            <h2 className="font-display uppercase leading-[0.88] text-[clamp(3.2rem,8.5vw,7.5rem)] text-[#F4F7FB] mt-2">
              GRAB A <span className="text-[#22C55E]">PACK.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pointer-auto">
            {/* Card 1 */}
            <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F4F7FB]/60">
                  Retail Pack · 250ml–1L
                </div>
                <h3 className="font-display uppercase text-3xl text-[#F4F7FB] mt-2">
                  Single Bottle
                </h3>
                <p className="text-sm text-[#F4F7FB]/70 mt-2">
                  Pick any individual cleaner for daily home, kitchen, or car
                  care.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onUpdateQty(0, 1);
                  onNotify("Added +1 Bathroom Cleaner to Cart");
                }}
                className="w-full py-3 rounded-full border border-white/25 hover:border-white text-xs font-semibold tracking-[0.16em] uppercase text-[#F4F7FB] transition-colors"
              >
                Add Flagship +
              </button>
            </div>

            {/* Card 2: Highlighted */}
            <div className="relative rounded-2xl border-2 border-[#22C55E] bg-[#16A34A]/15 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <span className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-[#16A34A] text-white text-[10px] font-bold tracking-[0.18em] uppercase">
                Most Popular
              </span>
              <div>
                <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[#22C55E]">
                  Complete Home · All 8
                </div>
                <h3 className="font-display uppercase text-3xl text-[#F4F7FB] mt-2">
                  8-Product Combo
                </h3>
                <p className="text-sm text-[#F4F7FB]/80 mt-2">
                  One of each: Bathroom, Glass, Hand Wash, Dish Wash, Detergent,
                  Floor, Car Wash &amp; White Phenyl.
                </p>
              </div>
              <button
                type="button"
                onClick={onAddCombo}
                className="w-full py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold tracking-[0.16em] uppercase transition-colors"
              >
                Add Full Combo +8
              </button>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F4F7FB]/60">
                  Wholesale · 5L &amp; 20L Cans
                </div>
                <h3 className="font-display uppercase text-3xl text-[#F4F7FB] mt-2">
                  Dealer / Bulk
                </h3>
                <p className="text-sm text-[#F4F7FB]/70 mt-2">
                  Direct factory rates for kirana stores, hotels, hospitals, and
                  car wash studios across NCR.
                </p>
              </div>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  "Hello ULTRAWASH+, I want wholesale/dealer pricing for 5L/20L bulk cans."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full border border-white/25 hover:border-white text-center text-xs font-semibold tracking-[0.16em] uppercase text-[#F4F7FB] transition-colors"
              >
                Dealer Enquiry →
              </a>
            </div>
          </div>
        </div>

        {/* Interactive 8-Product Cart & WhatsApp Order Builder */}
        <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-8 space-y-6 pointer-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#22C55E]">
                Direct Factory Order
              </div>
              <h3 className="font-display uppercase text-3xl sm:text-4xl text-[#F4F7FB] mt-1">
                Your Cart &amp; Bulk Quote
              </h3>
            </div>
            <div className="text-sm text-[#F4F7FB]/75">
              Proprietor:{" "}
              <strong className="text-white">{COMPANY_INFO.proprietor}</strong>{" "}
              · Ghaziabad
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {PRODUCTS.map((p, idx) => (
              <div
                key={p.id}
                className="rounded-xl border border-white/10 bg-[#020C06]/80 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#22C55E]">
                    {p.category}
                  </div>
                  <div className="font-semibold text-base text-[#F4F7FB] mt-0.5">
                    {p.name}
                  </div>
                  <div className="text-xs text-[#F4F7FB]/50 mt-0.5">
                    {p.sizes.join(" · ")}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <span className="text-xs text-[#F4F7FB]/65">Qty</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Decrease ${p.name}`}
                      onClick={() => onUpdateQty(idx, -1)}
                      className="w-7 h-7 rounded-full border border-white/20 hover:border-white text-xs font-bold"
                    >
                      -
                    </button>
                    <span className="w-6 text-center text-sm font-semibold">
                      {quantities[idx]}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${p.name}`}
                      onClick={() => onUpdateQty(idx, 1)}
                      className="w-7 h-7 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
              <input
                type="text"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="Your Name / Shop Name"
                className="px-4 py-3 rounded-full bg-[#020C06] border border-white/20 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#22C55E]"
              />
              <input
                type="text"
                value={buyerCity}
                onChange={(e) => setBuyerCity(e.target.value)}
                placeholder="City / Area (e.g. Ghaziabad)"
                className="px-4 py-3 rounded-full bg-[#020C06] border border-white/20 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#22C55E]"
              />
              <select
                value={buyerType}
                onChange={(e) => setBuyerType(e.target.value)}
                className="px-4 py-3 rounded-full bg-[#020C06] border border-white/20 text-sm text-white focus:outline-none focus:border-[#22C55E]"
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
                <div className="text-[11px] uppercase tracking-wider text-[#F4F7FB]/50">
                  Selected
                </div>
                <div className="font-display text-2xl text-[#22C55E]">
                  {totalUnits} UNITS
                </div>
              </div>
              {totalUnits > 0 && (
                <button
                  type="button"
                  onClick={onResetQuotes}
                  className="px-4 py-3 rounded-full border border-white/20 hover:border-white text-xs font-semibold uppercase tracking-wider"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="px-6 py-3.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold tracking-[0.15em] uppercase transition-colors"
              >
                Send on WhatsApp →
              </button>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pointer-auto">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex flex-col justify-between space-y-4"
            >
              <p className="text-sm text-[#F4F7FB]/80 leading-relaxed">
                {t.quote}
              </p>
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-[#F4F7FB]">{t.name}</div>
                  <div className="text-[#F4F7FB]/50">{t.location}</div>
                </div>
                <span className="text-[#22C55E] uppercase tracking-wider font-semibold">
                  {t.badge}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className="pt-10 border-t border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-[#F4F7FB]/60 pointer-auto">
          <div className="space-y-1.5">
            <div className="font-display text-2xl text-[#F4F7FB]">
              ULTRA<span className="text-[#22C55E]">WASH+</span>
            </div>
            <p>
              {COMPANY_INFO.proprietor} ·{" "}
              <a
                href={`tel:+91${COMPANY_INFO.phones[0]}`}
                className="hover:text-white"
              >
                {COMPANY_INFO.phones[0]}
              </a>{" "}
              /{" "}
              <a
                href={`tel:+91${COMPANY_INFO.phones[1]}`}
                className="hover:text-white"
              >
                {COMPANY_INFO.phones[1]}
              </a>
            </p>
            <p>
              {COMPANY_INFO.addressLine1} {COMPANY_INFO.addressLine2} · “
              {COMPANY_INFO.hindiMotto}”
            </p>
          </div>

          <a
            href="#top"
            className="px-5 py-2.5 rounded-full border border-white/20 hover:border-white text-[#F4F7FB] font-semibold tracking-[0.16em] uppercase transition-colors"
          >
            Back to Top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
