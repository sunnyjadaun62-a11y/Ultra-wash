"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { COMPANY_INFO, PRODUCTS } from "@/data/products";
import { renderBottleSnapshots } from "@/lib/bottleSnapshots";

const COVER_TABLE: [number, number][] = [
  [0, 0],
  [0.031, 0.006],
  [0.134, 0.012],
  [0.206, 0.023],
  [0.278, 0.047],
  [0.34, 0.07],
  [0.412, 0.105],
  [0.485, 0.158],
  [0.546, 0.246],
  [0.583, 0.55],
  [0.62, 0.825],
  [0.69, 0.9],
  [0.79, 0.94],
  [0.85, 0.956],
  [0.93, 0.975],
  [1, 1],
];

function sampleCover(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  for (let i = 0; i < COVER_TABLE.length - 1; i++) {
    const [t0, c0] = COVER_TABLE[i];
    const [t1, c1] = COVER_TABLE[i + 1];
    if (t >= t0 && t <= t1) {
      const k = (t - t0) / (t1 - t0);
      const smooth = 3 * k * k - 2 * k * k * k;
      return c0 + (c1 - c0) * smooth;
    }
  }
  return 1;
}

function easeOutQuad(x: number): number {
  const c = Math.max(0, Math.min(1, x));
  return 1 - (1 - c) * (1 - c);
}

interface FloatingPieceSpec {
  x: number;
  y: number;
  w: number;
  rot: number;
  mirror: boolean;
  layer: "fruit" | "corner";
  dur: string;
  delay: string;
}

const FLOATING_PIECES: FloatingPieceSpec[] = [
  { x: 383, y: 178, w: 96, rot: 0, mirror: false, layer: "fruit", dur: "3.6s", delay: "-1.1s" },
  { x: 960, y: 232, w: 108, rot: 12, mirror: false, layer: "fruit", dur: "4.3s", delay: "-2.7s" },
  { x: 295, y: 478, w: 118, rot: -8, mirror: false, layer: "fruit", dur: "3.9s", delay: "-0.6s" },
  { x: 1247, y: 455, w: 112, rot: 15, mirror: true, layer: "fruit", dur: "4.7s", delay: "-3.2s" },
  { x: 968, y: 590, w: 102, rot: 30, mirror: false, layer: "fruit", dur: "3.4s", delay: "-1.9s" },
  { x: -15, y: 590, w: 255, rot: 0, mirror: false, layer: "corner", dur: "4.8s", delay: "-2.2s" },
  { x: 1282, y: 40, w: 200, rot: 0, mirror: true, layer: "corner", dur: "4.5s", delay: "-0.9s" },
];

const SHADOW_ELLIPSES = [
  { cx: 345, cy: 650, w: 170, h: 24 },
  { cx: 720, cy: 708, w: 320, h: 30 },
  { cx: 1318, cy: 638, w: 160, h: 22 },
  { cx: 1045, cy: 760, w: 150, h: 22 },
];

const PARALLAX_FACTORS = {
  word: 0.4,
  shadow: 0.3,
  bottle: 0.15,
  fruit: 0.55,
  corner: 0.75,
} as const;

interface WordLayout {
  fontSize: number;
  letterSpacing: string;
  top: number;
}

function computeWordLayout(
  word: string,
  maxWidthDesignPx: number,
  ctx: CanvasRenderingContext2D | null
): WordLayout {
  let fontSize = 445;
  let letterSpacing = "0.005em";

  if (ctx) {
    ctx.font = '700 100px "Poppins", system-ui, sans-serif';
    const metrics = ctx.measureText(word);
    const inkAt100 =
      (metrics.actualBoundingBoxLeft ?? 0) +
      (metrics.actualBoundingBoxRight ?? metrics.width);

    if (inkAt100 > 0) {
      const widthAt445 = (inkAt100 / 100) * 445;
      if (widthAt445 > maxWidthDesignPx) {
        letterSpacing = "-0.035em";
        const target = Math.min(1360, maxWidthDesignPx * 0.94);
        fontSize = Math.min(445, Math.floor((target / inkAt100) * 100));
      }
    }
  }

  const baseline = 403.5 + (0.698 * fontSize) / 2;
  const top = baseline - 0.85 * fontSize;
  return { fontSize, letterSpacing, top };
}

interface BlendyHeroSliderProps {
  activeIndex: number;
  onChangeIndex: (index: number) => void;
}

export function BlendyHeroSlider({
  activeIndex,
  onChangeIndex,
}: BlendyHeroSliderProps) {
  const [snapshots, setSnapshots] = useState<Record<string, string>>({});
  const [wordLayouts, setWordLayouts] = useState<WordLayout[]>(() =>
    PRODUCTS.map((p) => computeWordLayout(p.shortName, 1330, null))
  );
  const [frameBox, setFrameBox] = useState({ u: 1, left: 0, top: 0 });
  const [underline, setUnderline] = useState({ left: 0, width: 0 });
  const [revealed, setRevealed] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const layerRefs = useRef<
    Record<
      number,
      {
        word: HTMLDivElement | null;
        shadow: HTMLDivElement | null;
        bottle: HTMLDivElement | null;
        fruit: HTMLDivElement | null;
        corner: HTMLDivElement | null;
      }
    >
  >({});
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const currentIdxRef = useRef(activeIndex);
  const isTransitioningRef = useRef(false);
  const lastInteractionRef = useRef(0);
  const pointerDownRef = useRef<{ x: number; y: number } | null>(null);
  const reducedMotionRef = useRef(false);

  // Measure viewport & update --u and word layouts
  const updateLayout = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobile = vw <= 820 || vh > vw;

    const u = isMobile
      ? Math.min(vw / 640, (vh - 200) / 620)
      : Math.min(vw / 1440, vh / 900);

    const fy = isMobile ? 8 : 0;
    const left = vw / 2 - 720 * u;
    const top = vh / 2 - 450 * u + fy;

    document.documentElement.style.setProperty("--u", `${u}px`);
    setFrameBox({ u, left, top });

    const visibleFrameW = isMobile
      ? Math.min(1440, vw / Math.max(u, 0.1)) * 0.86
      : 1330;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    setWordLayouts(
      PRODUCTS.map((p) => computeWordLayout(p.shortName, visibleFrameW, ctx))
    );
  }, []);

  // Update active tab underline & keep active tab scrolled into view on mobile
  const syncUnderline = useCallback((idx: number) => {
    const btn = tabRefs.current[idx];
    if (!btn) return;
    setUnderline({
      left: btn.offsetLeft,
      width: btn.offsetWidth,
    });
    const nav = btn.closest("nav");
    if (nav && nav.scrollWidth > nav.clientWidth) {
      const targetScroll =
        btn.offsetLeft - nav.clientWidth / 2 + btn.offsetWidth / 2;
      nav.scrollTo({
        left: Math.max(0, targetScroll),
        behavior: reducedMotionRef.current ? "auto" : "smooth",
      });
    }
  }, []);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Render 3D bottles to transparent PNG snapshots once
    setSnapshots(renderBottleSnapshots());
    updateLayout();

    document.fonts.ready.then(() => {
      updateLayout();
      syncUnderline(currentIdxRef.current);
      setRevealed(true);
    });

    const failsafe = setTimeout(() => {
      setRevealed(true);
    }, 3000);

    window.addEventListener("resize", updateLayout);
    return () => {
      clearTimeout(failsafe);
      window.removeEventListener("resize", updateLayout);
    };
  }, [updateLayout, syncUnderline]);

  useEffect(() => {
    syncUnderline(activeIndex);
  }, [activeIndex, frameBox, syncUnderline]);

  // Measured 970ms panel wipe transition
  const transitionTo = useCallback(
    (nextIdx: number, dir: 1 | -1) => {
      const fromIdx = currentIdxRef.current;
      if (nextIdx === fromIdx || isTransitioningRef.current) return;

      const slideA = slideRefs.current[fromIdx];
      const slideB = slideRefs.current[nextIdx];
      const layersA = layerRefs.current[fromIdx];
      const layersB = layerRefs.current[nextIdx];

      if (!slideA || !slideB || !layersA || !layersB) {
        currentIdxRef.current = nextIdx;
        onChangeIndex(nextIdx);
        return;
      }

      if (reducedMotionRef.current) {
        slideA.style.visibility = "hidden";
        slideA.style.zIndex = "0";
        slideB.style.visibility = "visible";
        slideB.style.zIndex = "2";
        currentIdxRef.current = nextIdx;
        onChangeIndex(nextIdx);
        return;
      }

      isTransitioningRef.current = true;
      onChangeIndex(nextIdx);

      const frameW = 1440 * frameBox.u;

      slideB.style.visibility = "visible";
      slideB.style.zIndex = "1";
      slideB.style.clipPath = "none";

      slideA.style.visibility = "visible";
      slideA.style.zIndex = "2";

      const startTime = performance.now();
      const wipeDuration = 970;

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const t = elapsed / wipeDuration;
        const c = sampleCover(Math.min(1, t));

        // Cover A from right->left (forward) or left->right (backward)
        if (t < 1) {
          slideA.style.clipPath =
            dir === 1
              ? `inset(0 ${c * 100}% 0 0)`
              : `inset(0 0 0 ${c * 100}%)`;

          const driftA = -dir * c * 0.14 * frameW;
          Object.values(layersA).forEach((el) => {
            if (el) el.style.transform = `translate3d(${driftA}px, 0, 0)`;
          });
        } else {
          slideA.style.visibility = "hidden";
          slideA.style.clipPath = "none";
          Object.values(layersA).forEach((el) => {
            if (el) el.style.transform = "";
          });
        }

        // B arrives with parallax starting halfway through the sweep
        const kRaw = (t - 0.5) / 0.42;
        const k = easeOutQuad(kRaw);

        (Object.keys(PARALLAX_FACTORS) as (keyof typeof PARALLAX_FACTORS)[]).forEach(
          (key) => {
            const el = layersB[key];
            if (!el) return;
            const offset =
              dir * (1 - k) * PARALLAX_FACTORS[key] * frameW;
            el.style.transform = `translate3d(${offset}px, 0, 0)`;
          }
        );

        if (t < 1 || kRaw < 1) {
          requestAnimationFrame(tick);
        } else {
          slideB.style.zIndex = "2";
          Object.values(layersB).forEach((el) => {
            if (el) el.style.transform = "";
          });
          slideRefs.current.forEach((s, i) => {
            if (s && i !== nextIdx) {
              s.style.visibility = "hidden";
              s.style.zIndex = "0";
              s.style.clipPath = "none";
            }
          });
          currentIdxRef.current = nextIdx;
          isTransitioningRef.current = false;
        }
      };

      requestAnimationFrame(tick);
    },
    [frameBox.u, onChangeIndex]
  );

  const handleStep = useCallback(
    (dir: 1 | -1, userAction = true) => {
      if (userAction) lastInteractionRef.current = Date.now();
      const len = PRODUCTS.length;
      const next = (currentIdxRef.current + dir + len) % len;
      transitionTo(next, dir);
    },
    [transitionTo]
  );

  const handleTabClick = useCallback(
    (idx: number) => {
      lastInteractionRef.current = Date.now();
      if (idx === currentIdxRef.current) return;
      const dir: 1 | -1 = idx > currentIdxRef.current ? 1 : -1;
      transitionTo(idx, dir);
    },
    [transitionTo]
  );

  // Sync external product changes (e.g. from lower sections)
  useEffect(() => {
    if (
      activeIndex !== currentIdxRef.current &&
      !isTransitioningRef.current
    ) {
      const dir: 1 | -1 = activeIndex > currentIdxRef.current ? 1 : -1;
      transitionTo(activeIndex, dir);
    }
  }, [activeIndex, transitionTo]);

  // Autoplay every 2600ms (pauses 6s on any interaction)
  useEffect(() => {
    const timer = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - lastInteractionRef.current < 6000) return;
      if (window.scrollY > window.innerHeight * 0.5) return;
      handleStep(1, false);
    }, 2600);

    return () => clearInterval(timer);
  }, [handleStep]);

  // Keyboard ArrowLeft / ArrowRight
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        handleStep(1, true);
      } else if (e.key === "ArrowLeft") {
        handleStep(-1, true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleStep]);

  const uiRevealStyle = (delayMs: number): React.CSSProperties =>
    reducedMotionRef.current
      ? { opacity: 1 }
      : {
          opacity: revealed ? 1 : 0,
          translate: revealed ? "0 0" : "0 14px",
          transition: `opacity 1000ms cubic-bezier(0.22, 0.8, 0.3, 1) ${delayMs}ms, translate 1000ms cubic-bezier(0.22, 0.8, 0.3, 1) ${delayMs}ms`,
        };

  return (
    <section
      id="hero"
      ref={stageRef}
      onPointerDown={(e) => {
        pointerDownRef.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={(e) => {
        if (!pointerDownRef.current) return;
        const dx = e.clientX - pointerDownRef.current.x;
        const dy = e.clientY - pointerDownRef.current.y;
        pointerDownRef.current = null;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
          handleStep(dx < 0 ? 1 : -1, true);
        }
      }}
      className="relative w-full h-screen min-h-[600px] overflow-hidden select-none"
    >
      {/* 4+ Product Slides */}
      {PRODUCTS.map((product, idx) => {
        const wl = wordLayouts[idx] ?? wordLayouts[0];
        const isFirstVisible = idx === 0;
        if (!layerRefs.current[idx]) {
          layerRefs.current[idx] = {
            word: null,
            shadow: null,
            bottle: null,
            fruit: null,
            corner: null,
          };
        }

        return (
          <article
            key={product.id}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            style={{
              backgroundColor: product.heroBackdrop,
              visibility: isFirstVisible ? "visible" : "hidden",
              zIndex: isFirstVisible ? 2 : 0,
            }}
            className="absolute inset-0 overflow-hidden"
          >
            {/* 1440 x 900 Design Frame */}
            <div
              style={{
                width: "calc(1440 * var(--u))",
                height: "calc(900 * var(--u))",
                left: `${frameBox.left}px`,
                top: `${frameBox.top}px`,
              }}
              className="absolute"
            >
              {/* Layer 1: Giant Product Word */}
              <div
                ref={(el) => {
                  layerRefs.current[idx].word = el;
                }}
                className="absolute inset-0 pointer-events-none"
              >
                <div
                  style={{
                    fontSize: `calc(${wl.fontSize} * var(--u))`,
                    letterSpacing: wl.letterSpacing,
                    top: `calc(${wl.top} * var(--u))`,
                    lineHeight: 1,
                  }}
                  className="absolute left-1/2 -translate-x-1/2 font-bold text-white whitespace-nowrap"
                >
                  {product.shortName}
                </div>
              </div>

              {/* Layer 2: Floor Shadows */}
              <div
                ref={(el) => {
                  layerRefs.current[idx].shadow = el;
                }}
                className="absolute inset-0 pointer-events-none"
              >
                {SHADOW_ELLIPSES.map((s, sIdx) => (
                  <div
                    key={sIdx}
                    style={{
                      left: `calc(${s.cx - s.w / 2} * var(--u))`,
                      top: `calc(${s.cy - s.h / 2} * var(--u))`,
                      width: `calc(${s.w} * var(--u))`,
                      height: `calc(${s.h} * var(--u))`,
                      background:
                        "radial-gradient(closest-side, rgba(6, 21, 45, 0.32), transparent)",
                      filter: "blur(calc(4 * var(--u)))",
                    }}
                    className="absolute rounded-full"
                  />
                ))}
              </div>

              {/* Layer 3: Centered Bottle (never bobs) */}
              <div
                ref={(el) => {
                  layerRefs.current[idx].bottle = el;
                }}
                className="absolute inset-0 pointer-events-none"
              >
                <div
                  style={{
                    left: "calc(505 * var(--u))",
                    top: "calc(125 * var(--u))",
                    width: "calc(430 * var(--u))",
                    height: "calc(550 * var(--u))",
                  }}
                  className="absolute flex items-center justify-center"
                >
                  {snapshots[product.id] && (
                    <img
                      src={snapshots[product.id]}
                      alt={`ULTRAWASH+ ${product.name}`}
                      className="w-full h-full object-contain drop-shadow-2xl"
                      draggable={false}
                    />
                  )}
                </div>
              </div>

              {/* Layer 4: Floating Water / Foam Droplets */}
              <div
                ref={(el) => {
                  layerRefs.current[idx].fruit = el;
                }}
                className="absolute inset-0 pointer-events-none"
              >
                {FLOATING_PIECES.filter((p) => p.layer === "fruit").map(
                  (piece, pIdx) => (
                    <div
                      key={pIdx}
                      style={{
                        left: `calc(${piece.x} * var(--u))`,
                        top: `calc(${piece.y} * var(--u))`,
                        width: `calc(${piece.w} * var(--u))`,
                        height: `calc(${piece.w} * var(--u))`,
                        transform: piece.mirror ? "scaleX(-1)" : undefined,
                      }}
                      className="absolute"
                    >
                      <div
                        style={
                          {
                            "--rot": `${piece.rot}deg`,
                            "--dur": piece.dur,
                            "--delay": piece.delay,
                            background:
                              "radial-gradient(circle at 32% 30%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.38) 45%, rgba(255,255,255,0.08) 78%, transparent 100%)",
                            boxShadow:
                              "inset -6px -8px 14px rgba(6,21,45,0.18), 0 10px 24px rgba(6,21,45,0.12)",
                          } as React.CSSProperties
                        }
                        className="hero-bob w-full h-full rounded-[44%_56%_52%_48%/48%_44%_56%_52%] border border-white/40"
                      />
                    </div>
                  )
                )}
              </div>

              {/* Layer 5: Blurred Corner Drops */}
              <div
                ref={(el) => {
                  layerRefs.current[idx].corner = el;
                }}
                style={{ filter: "blur(calc(9 * var(--u)))" }}
                className="absolute inset-0 pointer-events-none"
              >
                {FLOATING_PIECES.filter((p) => p.layer === "corner").map(
                  (piece, pIdx) => (
                    <div
                      key={pIdx}
                      style={{
                        left: `calc(${piece.x} * var(--u))`,
                        top: `calc(${piece.y} * var(--u))`,
                        width: `calc(${piece.w} * var(--u))`,
                        height: `calc(${piece.w} * var(--u))`,
                        transform: piece.mirror ? "scaleX(-1)" : undefined,
                      }}
                      className="absolute"
                    >
                      <div
                        style={
                          {
                            "--rot": `${piece.rot}deg`,
                            "--dur": piece.dur,
                            "--delay": piece.delay,
                            background:
                              "radial-gradient(circle at 35% 32%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.28) 55%, transparent 100%)",
                          } as React.CSSProperties
                        }
                        className="hero-bob w-full h-full rounded-full"
                      />
                    </div>
                  )
                )}
              </div>
            </div>
          </article>
        );
      })}

      {/* Fixed/Overlay Tiny White UI Layer */}
      <div className="absolute inset-0 z-10 pointer-events-none text-white">
        {/* Header Row */}
        <header
          style={{
            left: "calc(50 * var(--n))",
            right: "calc(50 * var(--n))",
            top: "calc(26 * var(--n))",
            height: "calc(50 * var(--n))",
          }}
          className="absolute flex items-center justify-between gap-4 max-[820px]:!left-5 max-[820px]:!right-5 max-[820px]:!top-4 max-[820px]:!h-10"
        >
          {/* Logo in Baloo 2 800 */}
          <a
            href="#hero"
            style={{
              ...uiRevealStyle(250),
              fontFamily: "var(--font-logo)",
              fontSize: "calc(44 * var(--n))",
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}
            className="pointer-auto shrink-0 font-extrabold text-white ui-text-shadow max-[820px]:!text-[30px]"
          >
            ULTRA<span className="text-[#86EFAC]">WASH+</span>
          </a>

          {/* Centered Product Tabs + Sliding Underline */}
          <nav
            aria-label="Product switcher"
            style={uiRevealStyle(330)}
            className="pointer-auto relative flex-1 min-w-0 flex items-center justify-center gap-6 max-xl:gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-[820px]:absolute max-[820px]:left-4 max-[820px]:right-4 max-[820px]:top-[52px] max-[820px]:justify-start max-[820px]:px-1"
          >
            <div className="relative flex items-center gap-6 max-xl:gap-4 max-[820px]:gap-5 max-[820px]:mx-auto">
              {PRODUCTS.map((p, idx) => (
                <button
                  key={p.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  aria-current={idx === activeIndex ? "true" : undefined}
                  onClick={() => handleTabClick(idx)}
                  style={{
                    fontSize: "calc(16 * var(--n))",
                    paddingBlock: "calc(6 * var(--n))",
                  }}
                  className="font-medium text-white whitespace-nowrap ui-text-shadow cursor-pointer bg-transparent border-0 max-[820px]:!text-[13px]"
                >
                  {p.shortName}
                </button>
              ))}

              {/* 2px White Sliding Underline */}
              <span
                aria-hidden="true"
                style={{
                  bottom: "calc(-2 * var(--n))",
                  height: "2px",
                  borderRadius: "2px",
                  width: `${underline.width}px`,
                  transform: `translateX(${underline.left}px)`,
                  transition: reducedMotionRef.current
                    ? "none"
                    : "transform 0.6s cubic-bezier(0.65, 0, 0.35, 1), width 0.6s cubic-bezier(0.65, 0, 0.35, 1)",
                }}
                className="absolute left-0 bg-white pointer-events-none"
              />
            </div>
          </nav>

          {/* Right Account / Quick Links */}
          <div
            style={{
              ...uiRevealStyle(410),
              gap: "calc(18 * var(--n))",
              fontSize: "calc(18 * var(--n))",
            }}
            className="pointer-auto shrink-0 flex items-center font-medium text-white ui-text-shadow max-[820px]:!text-[14px] max-[820px]:!gap-2.5"
          >
            <a href="#products" className="hover:opacity-80 transition-opacity">
              Catalog
            </a>
            <span className="opacity-90">|</span>
            <a
              href={`tel:+91${COMPANY_INFO.phones[0]}`}
              className="hover:opacity-80 transition-opacity"
            >
              Call
            </a>
          </div>
        </header>

        {/* Bottom-Center SHOP NOW */}
        <a
          href="#bulk-order"
          style={{
            ...uiRevealStyle(570),
            bottom: "calc(36 * var(--n))",
            fontSize: "calc(21 * var(--n))",
            letterSpacing: "0.2em",
            padding: "calc(10 * var(--n)) calc(16 * var(--n))",
          }}
          className="pointer-auto absolute left-1/2 -translate-x-1/2 font-semibold text-white ui-text-shadow hover:opacity-80 transition-opacity max-[820px]:!text-[15px] max-[820px]:!bottom-[22px]"
        >
          SHOP NOW
        </a>

        {/* Bottom-Left Previous Arrow */}
        <button
          type="button"
          aria-label="Previous product"
          onClick={() => handleStep(-1, true)}
          style={{
            ...uiRevealStyle(490),
            left: "calc(36 * var(--n))",
            bottom: "calc(30 * var(--n))",
            width: "calc(52 * var(--n))",
            height: "calc(52 * var(--n))",
          }}
          className="pointer-auto absolute flex items-center justify-center bg-transparent border-0 text-white cursor-pointer hover:opacity-75 transition-opacity max-[820px]:!left-2 max-[820px]:!bottom-3 max-[820px]:!w-12 max-[820px]:!h-12"
        >
          <svg
            viewBox="0 0 28 28"
            fill="none"
            style={{
              width: "calc(28 * var(--n))",
              height: "calc(28 * var(--n))",
            }}
            className="max-[820px]:!w-6 max-[820px]:!h-6"
          >
            <path
              d="M24 14H4 M12 6l-8 8 8 8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Bottom-Right Next Arrow */}
        <button
          type="button"
          aria-label="Next product"
          onClick={() => handleStep(1, true)}
          style={{
            ...uiRevealStyle(650),
            right: "calc(36 * var(--n))",
            bottom: "calc(30 * var(--n))",
            width: "calc(52 * var(--n))",
            height: "calc(52 * var(--n))",
          }}
          className="pointer-auto absolute flex items-center justify-center bg-transparent border-0 text-white cursor-pointer hover:opacity-75 transition-opacity max-[820px]:!right-2 max-[820px]:!bottom-3 max-[820px]:!w-12 max-[820px]:!h-12"
        >
          <svg
            viewBox="0 0 28 28"
            fill="none"
            style={{
              width: "calc(28 * var(--n))",
              height: "calc(28 * var(--n))",
            }}
            className="max-[820px]:!w-6 max-[820px]:!h-6"
          >
            <path
              d="M4 14h20 M16 6l8 8-8 8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
