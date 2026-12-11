"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PRODUCTS } from "@/data/products";
import { Fizzora3DStage } from "@/components/Fizzora3DStage";
import { FizzoraHeader } from "@/components/FizzoraHeader";
import { FizzoraHero } from "@/components/FizzoraHero";
import { FizzoraStory } from "@/components/FizzoraStory";
import { FizzoraProducts } from "@/components/FizzoraProducts";
import { FizzoraResults } from "@/components/FizzoraResults";
import { FizzoraFinale } from "@/components/FizzoraFinale";
import { Toast } from "@/components/Toast";

export function UltrawashApp() {
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const [quoteQuantities, setQuoteQuantities] = useState<number[]>(() =>
    new Array(PRODUCTS.length).fill(0)
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleSelectProduct = useCallback((index: number) => {
    setActiveProductIndex(index);
  }, []);

  const handleUpdateQty = useCallback((index: number, delta: number) => {
    setQuoteQuantities((prev) =>
      prev.map((qty, i) => (i === index ? Math.max(0, qty + delta) : qty))
    );
  }, []);

  const handleAddToCart = useCallback(
    (index: number) => {
      handleUpdateQty(index, 1);
      const product = PRODUCTS[index];
      if (product) {
        showToast(`Added +1 ${product.name} to Cart`);
      }
    },
    [handleUpdateQty, showToast]
  );

  const handleAddCombo = useCallback(() => {
    setQuoteQuantities((prev) => prev.map((qty) => qty + 1));
    showToast("Added 8-Product Home Combo (+8 units) to Cart");
  }, [showToast]);

  const handleResetQuotes = useCallback(() => {
    setQuoteQuantities(new Array(PRODUCTS.length).fill(0));
    showToast("Cleared cart items.");
  }, [showToast]);

  const cartCount = quoteQuantities.reduce((sum, q) => sum + q, 0);

  return (
    <>
      <Fizzora3DStage activeProductIndex={activeProductIndex} />
      <FizzoraHeader cartCount={cartCount} />

      <main className="content-stage">
        <FizzoraHero activeProductIndex={activeProductIndex} />
        <FizzoraStory />
        <FizzoraProducts
          activeProductIndex={activeProductIndex}
          onSelectProduct={handleSelectProduct}
          onAddToCart={handleAddToCart}
        />
        <FizzoraResults onSelectProduct={handleSelectProduct} />
        <FizzoraFinale
          quantities={quoteQuantities}
          onUpdateQty={handleUpdateQty}
          onAddCombo={handleAddCombo}
          onResetQuotes={handleResetQuotes}
          onNotify={showToast}
        />
      </main>

      <Toast message={toastMessage} />
    </>
  );
}
