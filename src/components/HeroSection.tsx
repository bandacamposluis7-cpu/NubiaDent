"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { CLINIC_INFO, buildWhatsAppUrl } from "@/data/clinic";
import { SmartImage } from "@/components/SmartImage";

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const quickWhatsApp = buildWhatsAppUrl(
    "Hola Dra. Elsa (Nubia Dent Lima), me gustaría agendar una cita."
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20"
    >
      {/* Subtle organic aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#C6A984]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-[340px] w-[340px] rounded-full bg-[#134E4A]/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial conversion column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C6A984]/50 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-[#0F3D3E] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#8A6B43]" aria-hidden="true" />
            <span>Nubia Dent · Consultorio Personal en {CLINIC_INFO.city}</span>
          </div>

          <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-[#0F3D3E] sm:text-5xl lg:text-[3.45rem]">
            Vuelve a sonreír con confianza, en manos suaves y sin dolor.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg">
            En <strong className="font-semibold text-[#1E293B]">Nubia Dent</strong>{" "}
            te atiende personalmente la{" "}
            <strong className="font-semibold text-[#0F3D3E]">Dra. Elsa</strong> de
            principio a fin. Sin apuros, con explicación clara desde el primer minuto
            y un trato cálido para que pierdas el miedo al dentista.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#134E4A] px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-[#0F3D3E]"
            >
              <span>Agendar cita con la Dra. Elsa</span>
              <ArrowRight className="h-4 w-4 text-[#C6A984]" aria-hidden="true" />
            </button>

            <a
              href={quickWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#D8D0C3] bg-white px-6 py-3.5 text-sm font-semibold text-[#0F3D3E] transition-all hover:border-[#134E4A] hover:bg-[#FAF9F6]"
            >
              <MessageCircle className="h-4 w-4 text-[#134E4A]" aria-hidden="true" />
              <span>Escribir por WhatsApp</span>
            </a>
          </div>

          {/* Direct patient value promises (no fake stats or trajectory) */}
          <div className="mt-10 grid gap-4 border-t border-[#E7E2D8] pt-6 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-[#0F3D3E]">
                Atención 100% directa
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                Siempre con la Dra. Elsa, nunca cambias de doctor.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#0F3D3E]">
                Sin dolor ni apuros
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                Avanzamos a tu ritmo para que te sientas tranquilo.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#0F3D3E]">
                Cita rápida en Lima
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                Coordina tu horario hoy mismo por WhatsApp.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right visual column featuring Dra. Elsa */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          className="relative lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-3xl border border-[#E7E2D8] bg-white p-3 shadow-float">
            <div className="aspect-square overflow-hidden rounded-[1.35rem] bg-[#F3EFE8]">
              <SmartImage
                src={CLINIC_INFO.heroImage}
                alt="Dra. Elsa en su consultorio personal Nubia Dent en Lima"
                priority
                className="object-top"
                fallbackLabel="Nubia Dent · Dra. Elsa"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mt-3 rounded-2xl border border-[#E7E2D8] bg-[#FAF9F6] p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#134E4A] text-white">
                    <CalendarCheck className="h-4 w-4 text-[#C6A984]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8A6B43]">
                      Consultorio Privado · Lima
                    </p>
                    <p className="text-sm font-semibold text-[#0F3D3E]">
                      Dra. Elsa — Atención Directa
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E7E2D8] bg-white px-3 py-1 text-xs font-semibold text-[#134E4A]">
                  <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
                  Agenda abierta
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[#E7E2D8]/80 pt-2.5 text-xs text-[#64748B]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#1E293B]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#134E4A]" aria-hidden="true" />
                  Trato cálido y diagnóstico honesto
                </span>
                <span className="font-semibold text-[#134E4A]">
                  {CLINIC_INFO.whatsappLocal}
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
