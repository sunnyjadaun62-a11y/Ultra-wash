const ANATOMY_CALLOUTS = [
  {
    num: "01",
    title: "Angled Nozzle",
    desc: "Reaches easily under toilet rims and corners without spilling or wasting liquid.",
  },
  {
    num: "02",
    title: "Strong Germ & Stain Action",
    desc: "Clears everyday bathroom germs, yellow marks, and bad odor quickly.",
  },
  {
    num: "03",
    title: "Thick Cling Liquid",
    desc: "Stays on vertical tiles and ceramic bowls long enough to loosen hard-water scale.",
  },
  {
    num: "04",
    title: "Direct Factory Pricing",
    desc: "Formulated and packed at our Ghaziabad unit so homes and shopkeepers get honest rates.",
  },
];

export function FormulaAnatomySection() {
  return (
    <section
      id="formula-anatomy"
      className="min-h-[125vh] flex items-center py-24 px-4 sm:px-8 lg:px-12 relative"
    >
      <div className="w-full max-w-[1720px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 surface-light rounded-2xl p-6 sm:p-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
            Built for Everyday Cleaning
          </span>
          <h2 className="font-bold text-3xl sm:text-4xl text-[#06152D] mt-2">
            Why Families &amp; Shopkeepers Trust ULTRAWASH+
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2.5">
            Practical packaging and thick, reliable formulas made for Indian
            homes, hard water, and daily use.
          </p>
        </div>

        {/* 4 Callout Cards flanking the rotating 3D bottle */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-x-80 items-center">
          {ANATOMY_CALLOUTS.map((item) => (
            <div
              key={item.num}
              className="callout-pin surface-light rounded-2xl p-6 border-l-4 border-[#0D2B6B]"
            >
              <div className="text-xs font-bold text-[#16A34A] mb-1.5">
                {item.num}
              </div>
              <h3 className="font-bold text-lg text-[#06152D]">{item.title}</h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
