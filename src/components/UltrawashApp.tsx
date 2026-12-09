"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PRODUCTS } from "@/data/products";
import { BlendyHeroSlider } from "@/components/BlendyHeroSlider";
import { ProductStudioSection } from "@/components/ProductStudioSection";
import { ProvenResultsSection } from "@/components/ProvenResultsSection";
import { ManufacturingTrustSection } from "@/components/ManufacturingTrustSection";
import { BulkOrderSection } from "@/components/BulkOrderSection";
import { Footer } from "@/components/Footer";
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

  const handleQuickAddQuote = useCallback(
    (index: number) => {
      handleUpdateQty(index, 1);
      const product = PRODUCTS[index];
      if (product) {
        showToast(`Added +1 ${product.name} to Bulk Quote!`);
      }
    },
    [handleUpdateQty, showToast]
  );

  const handleResetQuotes = useCallback(() => {
    setQuoteQuantities(new Array(PRODUCTS.length).fill(0));
    showToast("Cleared all selected quantities.");
  }, [showToast]);

  return (
    <>
      <BlendyHeroSlider
        activeIndex={activeProductIndex}
        onChangeIndex={handleSelectProduct}
      />

      <main className="bg-[#06152D] overflow-x-hidden">
        <ProductStudioSection
          activeProductIndex={activeProductIndex}
          onSelectProduct={handleSelectProduct}
          onQuickAddQuote={handleQuickAddQuote}
        />
        <ProvenResultsSection onSelectProduct={handleSelectProduct} />
        <ManufacturingTrustSection />
        <BulkOrderSection
          quantities={quoteQuantities}
          onUpdateQty={handleUpdateQty}
          onResetQuotes={handleResetQuotes}
          onNotify={showToast}
        />
        <Footer onSelectProduct={handleSelectProduct} />
      </main>

      <Toast message={toastMessage} />
    </>
  );
}
