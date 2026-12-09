"use client";

import { useEffect, useState } from "react";

interface LoaderCurtainProps {
  ready: boolean;
}

export function LoaderCurtain({ ready }: LoaderCurtainProps) {
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 350);
    const removeTimer = setTimeout(() => {
      setRemoved(true);
    }, 1050);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [ready]);

  if (removed) return null;

  return (
    <div
      id="loader"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#06152D] text-white transition-opacity duration-700 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative flex items-center justify-center w-16 h-16 mb-4">
        <div className="absolute inset-0 rounded-full border-3 border-white/15 border-t-[#16A34A] animate-spin" />
        <div className="w-10 h-10 rounded-full bg-[#0D2B6B] flex items-center justify-center font-bold text-sm">
          U+
        </div>
      </div>
      <p className="text-lg font-bold tracking-tight">
        ULTRAWASH<span className="text-[#16A34A]">+</span>
      </p>
      <p className="text-xs text-slate-300 mt-1">Loading product showcase...</p>
    </div>
  );
}
