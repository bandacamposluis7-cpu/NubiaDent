"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/clinic";

export function TestimonialsSection() {
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const handlePrev = () => {
    setFeaturedIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setFeaturedIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section id="testimonios" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6B43]">
              Pacientes en Lima
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#0F3D3E] sm:text-4xl">
              Quienes tenían miedo hoy vuelven sonriendo
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Testimonio anterior"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8D0C3] bg-white text-[#0F3D3E] transition-colors hover:border-[#134E4A] hover:bg-[#FAF9F6]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente testimonio"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8D0C3] bg-white text-[#0F3D3E] transition-colors hover:border-[#134E4A] hover:bg-[#FAF9F6]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((item, idx) => {
            const isHighlighted = idx === featuredIndex;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                onClick={() => setFeaturedIndex(idx)}
                className={`flex cursor-pointer flex-col justify-between rounded-3xl border p-6 transition-all ${
                  isHighlighted
                    ? "border-[#134E4A] bg-[#FAF9F6] shadow-soft"
                    : "border-[#E7E2D8] bg-[#FAF9F6]/65 hover:border-[#C6A984]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`Calificación de ${item.rating} de 5 estrellas`}
                    >
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-4 w-4 fill-[#C6A984] text-[#C6A984]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote
                      className="h-5 w-5 text-[#C6A984]/60"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#1E293B] sm:text-base">
                    «{item.quote}»
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E7E2D8] pt-4">
                  <p className="text-sm font-semibold text-[#0F3D3E]">
                    {item.patientName}
                  </p>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#8A6B43] border border-[#E7E2D8]">
                    {item.treatment}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
