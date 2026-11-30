"use client";

import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MoveHorizontal, Sparkles } from "lucide-react";
import { BEFORE_AFTER_CASES } from "@/data/clinic";
import { SmartImage } from "@/components/SmartImage";

export function BeforeAfterSlider() {
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0);
  const [position, setPosition] = useState(52);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeCase = BEFORE_AFTER_CASES[selectedCaseIndex];

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(94, Math.max(6, Math.round(rawPercent)));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(6, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(94, p + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(6);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(94);
    }
  };

  const scrollToBooking = () => {
    const el = document.getElementById("agendar");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="resultados" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left narrative + case switcher */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6B43]">
              Transformaciones Naturales
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#0F3D3E] sm:text-4xl">
              Imagina cómo puede lucir tu sonrisa
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Buscamos resultados armónicos que realcen tu rostro sin verse
              artificiales. Desliza para comparar.
            </p>

            <div className="mt-6 space-y-3" role="tablist" aria-label="Casos estéticos">
              {BEFORE_AFTER_CASES.map((item, idx) => {
                const isSelected = idx === selectedCaseIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedCaseIndex(idx);
                      setPosition(52);
                    }}
                    className={`w-full rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? "border-[#134E4A] bg-[#FAF9F6] shadow-sm"
                        : "border-[#E7E2D8] bg-white hover:border-[#C6A984]"
                    }`}
                  >
                    <span className="block font-serif text-lg font-medium text-[#0F3D3E]">
                      {item.title}
                    </span>
                    <p className="mt-1 text-xs font-medium text-[#134E4A]">
                      {item.treatment}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                      {item.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={scrollToBooking}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#134E4A] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#0F3D3E]"
            >
              <span>Quiero evaluar mi sonrisa</span>
              <ArrowRight className="h-4 w-4 text-[#C6A984]" aria-hidden="true" />
            </button>
          </motion.div>

          {/* Right interactive slider */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-[#E7E2D8] bg-[#FAF9F6] p-3 shadow-soft">
              <div
                ref={containerRef}
                role="slider"
                tabIndex={0}
                aria-label={`Comparador antes y después: ${activeCase.title}. Usa las flechas izquierda o derecha para ajustar.`}
                aria-valuemin={6}
                aria-valuemax={94}
                aria-valuenow={position}
                onKeyDown={handleKeyDown}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative aspect-[4/3] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl bg-[#EAE4DA]"
              >
                <SmartImage
                  src={activeCase.imageUrl}
                  alt={activeCase.imageAlt}
                  className="pointer-events-none brightness-[1.04] contrast-[1.03]"
                  fallbackLabel={activeCase.title}
                />

                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                >
                  <SmartImage
                    src={activeCase.imageUrl}
                    alt=""
                    className="brightness-[0.9] contrast-[0.92] saturate-[0.72] sepia-[0.22]"
                    fallbackLabel={activeCase.beforeLabel}
                  />
                </div>

                <div className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#0F3D3E]/85 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                  {activeCase.beforeLabel}
                </div>
                <div className="pointer-events-none absolute top-4 right-4 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#0F3D3E] shadow-sm backdrop-blur-sm">
                  {activeCase.afterLabel}
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_16px_rgba(15,61,62,0.45)]"
                  style={{ left: `${position}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#C6A984] bg-[#0F3D3E] text-white shadow-lg">
                    <MoveHorizontal className="h-5 w-5" />
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 px-2 pb-1 text-xs text-[#64748B]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#0F3D3E]">
                  <Sparkles className="h-3.5 w-3.5 text-[#8A6B43]" aria-hidden="true" />
                  Arrastra para ver el cambio
                </span>
                <span>Referencia visual de tratamiento</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
