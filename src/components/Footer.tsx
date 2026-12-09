"use client";

import { COMPANY_INFO, PRODUCTS } from "@/data/products";

interface FooterProps {
  onSelectProduct: (index: number) => void;
}

export function Footer({ onSelectProduct }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="pt-8 pb-16 px-4 sm:px-8 lg:px-12 relative">
      <div className="w-full max-w-[1720px] mx-auto surface-dark rounded-2xl p-8 sm:p-10 text-white border border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-8 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="font-bold text-2xl tracking-tight">
              <span className="text-white">{COMPANY_INFO.brandPrefix}</span>
              <span className="text-[#16A34A]">{COMPANY_INFO.brandSuffix}</span>
            </div>
            <p className="text-[#4ADE80] font-semibold text-sm">
              {COMPANY_INFO.tagline}
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">
              {COMPANY_INFO.subMotto}. Direct manufacturer of Hand Wash, Dish
              Wash, Detergent Liquid, Bathroom Cleaner, Glass Cleaner, Floor
              Cleaner, Car Wash, and White Phenyl.
            </p>
            <p className="italic font-semibold text-base text-slate-200">
              “{COMPANY_INFO.hindiMotto}”
            </p>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-bold text-base text-white">
              Manufacturer Contact
            </h4>

            <div className="space-y-2.5 text-sm">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="text-xs text-slate-400">Proprietor</div>
                <div className="font-semibold text-base text-white mt-0.5">
                  {COMPANY_INFO.proprietor}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="text-xs text-slate-400">
                  Phone &amp; WhatsApp
                </div>
                <div className="flex flex-wrap gap-3 font-semibold text-slate-100 mt-1">
                  <a
                    href={`tel:+91${COMPANY_INFO.phones[0]}`}
                    className="hover:text-[#4ADE80] transition-colors"
                  >
                    {COMPANY_INFO.phones[0]}
                  </a>
                  <span className="text-slate-600">|</span>
                  <a
                    href={`tel:+91${COMPANY_INFO.phones[1]}`}
                    className="hover:text-[#4ADE80] transition-colors"
                  >
                    {COMPANY_INFO.phones[1]}
                  </a>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="text-xs text-slate-400">Address</div>
                <p className="text-slate-200 mt-1 leading-relaxed">
                  {COMPANY_INFO.addressLine1}
                  <br />
                  {COMPANY_INFO.addressLine2}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Product Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-base text-white">Products</h4>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2 text-sm text-slate-300">
              {PRODUCTS.map((p, idx) => (
                <li key={p.id}>
                  <a
                    href="#products"
                    onClick={() => onSelectProduct(idx)}
                    className="hover:text-[#4ADE80] transition-colors"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {year} ULTRAWASH+. All Rights Reserved.</p>
          <p>
            Govindpuram, Ghaziabad - 201013 • {COMPANY_INFO.subMotto}
          </p>
        </div>
      </div>
    </footer>
  );
}
