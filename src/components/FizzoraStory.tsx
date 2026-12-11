const STATS = [
  {
    value: "99.9%",
    label: "Germ & stain shield across bathroom, floor, and hand wash formulas.",
  },
  {
    value: "8 PRO",
    label: "Complete home, kitchen, laundry, glass, phenyl, and car care range.",
  },
  {
    value: "0",
    label: "Middlemen — direct from our Govindpuram, Ghaziabad unit.",
  },
];

export function FizzoraStory() {
  return (
    <>
      {/* Act 1: 01 · WHAT'S INSIDE */}
      <section
        id="formula"
        className="min-h-[150svh] flex items-center px-5 sm:px-10 lg:px-14 py-24"
      >
        <div className="max-w-2xl space-y-5">
          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[#22C55E]">
            01 · What&apos;s Inside
          </div>
          <h2 className="font-display uppercase leading-[0.88] text-[clamp(3.4rem,9vw,8.5rem)] text-[#F4F7FB]">
            ACTIVE
            <br />
            <span className="text-[#22C55E]">FORMULA.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#F4F7FB]/75 max-w-lg leading-relaxed">
            Thick, high-viscosity liquids formulated for Indian hard water,
            heavy kitchen grease, and daily sanitation — without watery
            shortcuts.
          </p>
        </div>
      </section>

      {/* Act 2: THE BITE / 60-SEC ACTION */}
      <section
        id="action"
        className="min-h-[140svh] flex items-center px-5 sm:px-10 lg:px-14 py-24"
      >
        <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-6 space-y-4">
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F4F7FB]/60">
              60-Second Cling Action
            </div>
            <h2 className="font-display uppercase leading-[0.88] text-[clamp(3.2rem,8.5vw,7.5rem)] text-[#F4F7FB]">
              NO STICKY
              <br />
              <span className="text-[#22C55E]">RESIDUE.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#F4F7FB]/75 max-w-md leading-relaxed">
              Every bottle is batch-checked for thickness, pH balance, and
              leak-proof sealing before dispatch across Delhi-NCR.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/15 pt-8">
            {STATS.map((s) => (
              <div key={s.value} className="space-y-2">
                <div className="font-display text-5xl sm:text-6xl text-[#22C55E]">
                  {s.value}
                </div>
                <p className="text-xs sm:text-sm text-[#F4F7FB]/70 leading-relaxed">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
