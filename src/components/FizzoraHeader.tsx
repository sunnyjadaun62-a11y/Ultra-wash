"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "top", label: "Top" },
  { id: "formula", label: "The Formula" },
  { id: "action", label: "The Action" },
  { id: "products", label: "8 Products" },
  { id: "results", label: "Results" },
  { id: "finale", label: "Order" },
];

interface FizzoraHeaderProps {
  cartCount: number;
}

export function FizzoraHeader({ cartCount }: FizzoraHeaderProps) {
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-40% 0px -45% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-30 h-[82px] px-5 sm:px-10 flex items-center justify-between bg-gradient-to-b from-[#020C06]/90 via-[#020C06]/50 to-transparent backdrop-blur-[6px]">
        <a
          href="#top"
          className="font-display text-2xl sm:text-3xl tracking-wide text-[#F4F7FB] hover:opacity-90 transition-opacity"
        >
          ULTRA<span className="text-[#22C55E]">WASH+</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-[0.16em] uppercase text-[#F4F7FB]/80"
        >
          <a
            href="#formula"
            className="hover:text-[#F4F7FB] transition-colors"
          >
            The Formula
          </a>
          <a
            href="#products"
            className="hover:text-[#F4F7FB] transition-colors"
          >
            8 Products
          </a>
          <a
            href="#results"
            className="hover:text-[#F4F7FB] transition-colors"
          >
            Results
          </a>
          <a
            href="#finale"
            className="hover:text-[#F4F7FB] transition-colors"
          >
            Find a Pack
          </a>
        </nav>

        <a
          href="#finale"
          aria-live="polite"
          className="inline-flex items-center gap-2.5 pl-4 pr-2 py-1.5 rounded-full border border-white/20 bg-[#020C06]/70 hover:border-[#22C55E] transition-colors text-xs font-semibold tracking-[0.14em] uppercase text-[#F4FBF6]"
        >
          <span>Cart</span>
          <span className="w-6 h-6 rounded-full bg-[#16A34A] text-white flex items-center justify-center text-[11px] font-bold">
            {cartCount}
          </span>
        </a>
      </header>

      {/* Right-Edge Segmented Scroll Progress Indicator */}
      <aside
        aria-label="Section progress"
        className="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 hidden sm:flex flex-col gap-2.5 pointer-auto"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-label={`Jump to ${sec.label}`}
              title={sec.label}
              className={`w-[3px] rounded-full transition-all duration-300 ${
                isActive
                  ? "h-7 bg-[#22C55E]"
                  : "h-3.5 bg-white/25 hover:bg-white/60"
              }`}
            />
          );
        })}
      </aside>
    </>
  );
}
