"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BEFORE_AFTER_CASES, type BeforeAfterCase } from "@/data/products";

interface BeforeAfterCardProps {
  item: BeforeAfterCase;
  onViewProduct: (index: number) => void;
}

function BeforeAfterCard({ item, onViewProduct }: BeforeAfterCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(50);
  const [containerWidth, setContainerWidth] = useState<number>(400);
  const [imgFailed, setImgFailed] = useState(false);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      setContainerWidth(el.offsetWidth);
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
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
    const handlePointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      updateFromClientX(e.clientX);
    };
    const handlePointerUp = () => {
      isDraggingRef.current = false;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [updateFromClientX]);

  const afterSrc = imgFailed
    ? `https://placehold.co/800x600/16A34A/FFFFFF?text=${item.fallbackTextAfter}`
    : item.image;
  const beforeSrc = imgFailed
    ? `https://placehold.co/800x600/475569/FFFFFF?text=${item.fallbackTextBefore}`
    : item.image;

  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex flex-col">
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
        className="ba-slider-container h-64 w-full interactive-card cursor-ew-resize"
      >
        <img
          src={afterSrc}
          onError={() => setImgFailed(true)}
          alt={`After ULTRAWASH+ ${item.title}`}
          className="w-full h-full object-cover pointer-events-none"
        />
        <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-md bg-[#16A34A] text-white text-[11px] font-semibold pointer-events-none">
          After
        </span>

        <div className="ba-before-layer" style={{ width: `${percent}%` }}>
          <img
            src={beforeSrc}
            onError={() => setImgFailed(true)}
            alt={`Before ${item.title}`}
            className="h-full object-cover max-w-none pointer-events-none"
            style={{
              width: `${containerWidth}px`,
              filter: item.beforeFilter,
            }}
          />
          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-[#06152D]/85 text-white text-[11px] font-semibold whitespace-nowrap pointer-events-none">
            {item.beforeLabel}
          </span>
        </div>

        <div className="ba-handle-line" style={{ left: `${percent}%` }}>
          <div className="ba-handle-knob" title="Drag left or right to compare">
            ⇄
          </div>
        </div>
      </div>

      <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>{item.category}</span>
            <span>{item.badgeText}</span>
          </div>
          <h3 className="font-bold text-lg text-white mt-1">{item.title}</h3>
          <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
            {item.description}
          </p>
        </div>
        <div className="pt-3 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs font-medium text-[#4ADE80]">
            {item.usedLabel}
          </span>
          <button
            type="button"
            onClick={() => {
              onViewProduct(item.productIndex);
              document
                .getElementById("products")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-xs font-semibold text-white hover:underline"
          >
            View Product →
          </button>
        </div>
      </div>
    </div>
  );
}

interface ProvenResultsSectionProps {
  onSelectProduct: (index: number) => void;
}

export function ProvenResultsSection({
  onSelectProduct,
}: ProvenResultsSectionProps) {
  return (
    <section id="proven-results" className="py-20 px-4 sm:px-8 lg:px-12 relative">
      <div className="w-full max-w-[1720px] mx-auto">
        <div className="surface-dark rounded-2xl p-6 sm:p-10 text-white border border-white/10">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4ADE80]">
              Before &amp; After
            </span>
            <h2 className="font-bold text-3xl sm:text-4xl mt-1">
              Cleaning Results You Can See
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
              Drag the slider left or right to compare everyday stains and grease
              against the cleaned finish.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {BEFORE_AFTER_CASES.map((item) => (
              <BeforeAfterCard
                key={item.id}
                item={item}
                onViewProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
