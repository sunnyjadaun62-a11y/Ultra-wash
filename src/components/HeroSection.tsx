import { COMPANY_INFO } from "@/data/products";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-28 pb-16 px-4 sm:px-8 lg:px-12"
    >
      <div className="w-full max-w-[1720px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full surface-light text-xs font-semibold text-[#0D2B6B]">
            <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
            <span>Direct Manufacturer • {COMPANY_INFO.shortLocation}</span>
          </div>

          <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-[#06152D]">
            Powerful Cleaning.
            <br />
            <span className="text-[#16A34A]">Healthier Living.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-700 max-w-xl leading-relaxed surface-light p-4 sm:p-5 rounded-2xl">
            <strong className="text-[#06152D]">{COMPANY_INFO.subMotto}.</strong>{" "}
            Made at our Govindpuram, Ghaziabad unit—8 everyday home, kitchen,
            laundry, and vehicle cleaning products supplied directly for homes,
            shops, and institutions.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#product-studio"
              className="px-6 py-3.5 rounded-xl bg-[#06152D] hover:bg-[#0D2B6B] text-white font-semibold text-sm sm:text-base transition-colors"
            >
              View All 8 Products
            </a>
            <a
              href="#bulk-order"
              className="px-6 py-3.5 rounded-xl surface-light text-[#06152D] font-semibold text-sm sm:text-base hover:bg-white transition-colors"
            >
              Request Bulk Quote
            </a>
          </div>

          {/* Simple Key Facts */}
          <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
            <div className="surface-light rounded-xl p-3.5 text-center">
              <div className="font-bold text-lg sm:text-xl text-[#06152D]">
                8 Products
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                Complete Range
              </div>
            </div>
            <div className="surface-light rounded-xl p-3.5 text-center">
              <div className="font-bold text-lg sm:text-xl text-[#16A34A]">
                250ml – 20L
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                Retail &amp; Bulk
              </div>
            </div>
            <div className="surface-light rounded-xl p-3.5 text-center">
              <div className="font-bold text-lg sm:text-xl text-[#0D2B6B]">
                Direct Rate
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                Factory Supply
              </div>
            </div>
          </div>
        </div>

        {/* Right Column Space for 3D Hero Stage */}
        <div className="lg:col-span-6 h-[360px] sm:h-[440px] lg:h-[540px] relative flex items-end justify-end">
          <div className="surface-light rounded-2xl p-4 max-w-xs ml-auto hidden sm:block">
            <p className="text-xs font-semibold text-[#16A34A]">
              Featured Product
            </p>
            <p className="font-bold text-base text-[#06152D] mt-0.5">
              ULTRAWASH+ Bathroom Cleaner
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Scroll down to view the bottle in 3D or switch between all 8
              products below.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
