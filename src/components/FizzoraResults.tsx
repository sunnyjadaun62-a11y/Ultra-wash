"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BEFORE_AFTER_CASES, type BeforeAfterCase } from "@/data/products";

const CLEAN_STEPS = [
  { num: "01", title: "Apply Direct", desc: "Pour or spray directly onto tiles, utensils, or vehicle surface." },
  { num: "02", title: "Cling 60s", desc: "Let the thick active gel loosen hard-water scale and grease." },
  { num: "03", title: "Rinse Clean", desc: "Wipe or rinse with water for a spotless, fresh finish." },
];

function BeforeAfterCard({
  item,
  onSelectProduct,
}: {
  item: BeforeAfterCase;
  onSelectProduct: (idx: number) => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(50);
  const [containerWidth, setContainerWidth] = useState(400);
  const [imgFailed, setImgFailed] = useState(false);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateWidth = () => setContainerWidth(el.offsetWidth);
    updateWidth();
    const obs = new ResizeObserver(updateWidth);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const offsetX = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPercent((offsetX / rect.width) * 100);
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (isDraggingRef.current) updateFromClientX(e.clientX);
    };
    const onUp = () => {
      isDraggingRef.current = false;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [updateFromClientX]);

  const afterSrc = imgFailed
    ? `https://placehold.co/800x600/16A34A/FFFFFF?text=${item.fallbackTextAfter}`
    : item.image;
  const beforeSrc = imgFailed
    ? `https://placehold.co/800x600/06152D/FFFFFF?text=${item.fallbackTextBefore}`
    : item.image;

  return (
    <div className="rounded-2xl bg-[#020C06]/85 border border-white/15 overflow-hidden flex flex-col pointer-auto">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`Before and after comparison for ${item.title}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            setPercent((p) => Math.max(0, p - 5));
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            setPercent((p) => Math.min(100, p + 5));
          }
        }}
        onPointerDown={(e) => {
          isDraggingRef.current = true;
          updateFromClientX(e.clientX);
        }}
        className="ba-slider-container h-60 w-full cursor-ew-resize"
      >
        <img
          src={afterSrc}
          onError={() => setImgFailed(true)}
          alt={`After ${item.title}`}
          className="w-full h-full object-cover pointer-events-none"
        />
        <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-[#16A34A] text-white text-[10px] font-semibold uppercase tracking-wider pointer-events-none">
          After
        </span>

        <div className="ba-before-layer" style={{ width: `${percent}%` }}>
          <img
            src={beforeSrc}
            onError={() => setImgFailed(true)}
            alt={`Before ${item.title}`}
            className="h-full object-cover max-w-none pointer-events-none"
            style={{ width: `${containerWidth}px`, filter: item.beforeFilter }}
          />
          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-[#020C06]/85 text-white text-[10px] font-semibold uppercase tracking-wider whitespace-nowrap pointer-events-none">
            {item.beforeLabel}
          </span>
        </div>

        <div className="ba-handle-line" style={{ left: `${percent}%` }}>
          <div className="ba-handle-knob">⇄</div>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="text-[11px] uppercase tracking-[0.16em] text-[#22C55E] font-semibold">
            {item.category}
          </div>
          <h3 className="font-display uppercase text-2xl text-[#F4F7FB] mt-1">
            {item.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#F4F7FB]/70 mt-1.5 leading-relaxed">
            {item.description}
          </p>
        </div>
        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
          <span className="text-[#F4F7FB]/60">{item.usedLabel}</span>
          <button
            type="button"
            onClick={() => {
              onSelectProduct(item.productIndex);
              document
                .getElementById("products")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-[#22C55E] font-semibold uppercase tracking-wider hover:underline"
          >
            Inspect 3D →
          </button>
        </div>
      </div>
    </div>
  );
}

interface FizzoraResultsProps {
  onSelectProduct: (idx: number) => void;
}

export function FizzoraResults({ onSelectProduct }: FizzoraResultsProps) {
  return (
    <section
      id="results"
      className="min-h-[120svh] flex flex-col justify-center px-5 sm:px-10 lg:px-14 py-24"
    >
      <div className="w-full max-w-[1600px] mx-auto space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6">
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[#22C55E]">
              03 · The Clean
            </div>
            <h2 className="font-display uppercase leading-[0.88] text-[clamp(3.2rem,8.5vw,7.5rem)] text-[#F4F7FB] mt-2">
              SPARKLING.
              <br />
              <span className="text-[#22C55E]">ALWAYS.</span>
            </h2>
          </div>

          <div className="lg:col-span-6 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
            {CLEAN_STEPS.map((step) => (
              <div key={step.num} className="space-y-1">
                <div className="font-display text-2xl text-[#22C55E]">
                  {step.num}
                </div>
                <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#F4F7FB]">
                  {step.title}
                </div>
                <p className="text-xs text-[#F4F7FB]/65 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {BEFORE_AFTER_CASES.map((item) => (
            <BeforeAfterCard
              key={item.id}
              item={item}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
