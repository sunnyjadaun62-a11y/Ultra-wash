"use client";

import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { COMPANY_INFO } from "@/data/products";

const NAV_LINKS = [
  { href: "#hero", label: "Home" },
  { href: "#formula-anatomy", label: "Why Ultrawash+" },
  { href: "#product-studio", label: "Products" },
  { href: "#proven-results", label: "Results" },
  { href: "#manufacturing-trust", label: "Factory" },
  { href: "#bulk-order", label: "Order / Quote" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-30 px-4 sm:px-8 lg:px-12 py-3 pointer-events-none">
      <nav className="w-full max-w-[1720px] mx-auto surface-light rounded-2xl px-4 sm:px-6 lg:px-8 py-3 pointer-auto">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#06152D] p-1.5 flex items-center justify-center">
              <svg
                viewBox="0 0 64 64"
                className="w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 28L32 11L54 28"
                  stroke="#FFFFFF"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="27" y="23" width="4" height="4" rx="0.8" fill="#FFFFFF" />
                <rect x="33" y="23" width="4" height="4" rx="0.8" fill="#FFFFFF" />
                <rect x="27" y="29" width="4" height="4" rx="0.8" fill="#FFFFFF" />
                <rect x="33" y="29" width="4" height="4" rx="0.8" fill="#FFFFFF" />
                <path
                  d="M10 43C20 37 32 48 48 41"
                  stroke="#16A34A"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <div className="font-bold text-lg sm:text-xl tracking-tight leading-none">
                <span className="text-[#06152D]">{COMPANY_INFO.brandPrefix}</span>
                <span className="text-[#16A34A]">{COMPANY_INFO.brandSuffix}</span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 mt-0.5">
                Ghaziabad Manufacturer
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#06152D]/80">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#0D2B6B] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Buttons + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href={`tel:+91${COMPANY_INFO.phones[0]}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-[#06152D] font-semibold text-xs hover:bg-slate-100 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#0D2B6B]" />
              <span>{COMPANY_INFO.phones[0]}</span>
            </a>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Hello%20ULTRAWASH%2B%2C%20I%20would%20like%20to%20enquire%20about%20your%20cleaning%20products.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-xs sm:text-sm transition-colors"
            >
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-[#06152D] hover:bg-slate-100 transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-slate-200 grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#06152D]/85 hover:bg-slate-100 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
