"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Droplets,
  Heart,
  Shield,
  Smile,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import {
  DENTAL_SERVICES,
  type DentalService,
  type ServiceIconKey,
} from "@/data/clinic";

interface ServicesBentoProps {
  onSelectServiceForBooking: (serviceId: string) => void;
}

const SERVICE_ICONS: Record<ServiceIconKey, typeof Sparkles> = {
  sparkles: Sparkles,
  smile: Smile,
  shield: Shield,
  sun: Sun,
  heart: Heart,
  droplets: Droplets,
};

const SPAN_CLASSES: Record<DentalService["bentoSpan"], string> = {
  large: "lg:col-span-7",
  medium: "lg:col-span-5",
  compact: "lg:col-span-6",
};

export function ServicesBento({
  onSelectServiceForBooking,
}: ServicesBentoProps) {
  const [activeService, setActiveService] = useState<DentalService | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!activeService) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveService(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [activeService]);

  const openModal = (service: DentalService, trigger: HTMLElement) => {
    lastTriggerRef.current = trigger;
    setActiveService(service);
  };

  const handleBookService = (serviceId: string) => {
    setActiveService(null);
    onSelectServiceForBooking(serviceId);
  };

  return (
    <section id="servicios" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6B43]">
              ¿En qué te podemos ayudar?
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#0F3D3E] sm:text-4xl">
              Tratamientos pensados para que te sientas cómodo y seguro
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#64748B]">
            Elige lo que necesitas hoy y la Dra. Elsa te orientará con honestidad y
            sin rodeos en tu primera cita.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {DENTAL_SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon];
            const isPrimaryHeroCard = service.id === "diseno-sonrisa";

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className={`group relative flex flex-col justify-between rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft ${
                  SPAN_CLASSES[service.bentoSpan]
                } ${
                  isPrimaryHeroCard
                    ? "border-[#134E4A] bg-[#0F3D3E] text-white"
                    : "border-[#E7E2D8] bg-white text-[#1E293B]"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        isPrimaryHeroCard
                          ? "bg-white/10 text-[#C6A984]"
                          : "border border-[#E7E2D8] bg-[#FAF9F6] text-[#134E4A]"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        isPrimaryHeroCard
                          ? "bg-[#C6A984]/20 text-[#EBD7BE]"
                          : "bg-[#F3EFE8] text-[#8A6B43]"
                      }`}
                    >
                      {service.accentNote}
                    </span>
                  </div>

                  <p
                    className={`mt-5 text-xs font-medium uppercase tracking-wider ${
                      isPrimaryHeroCard ? "text-[#C6A984]" : "text-[#8A6B43]"
                    }`}
                  >
                    {service.tagline}
                  </p>
                  <h3
                    className={`mt-1.5 font-serif text-2xl font-medium ${
                      isPrimaryHeroCard ? "text-white" : "text-[#0F3D3E]"
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isPrimaryHeroCard ? "text-white/80" : "text-[#64748B]"
                    }`}
                  >
                    {service.shortDescription}
                  </p>
                </div>

                <div
                  className={`mt-6 flex items-center justify-between border-t pt-4 ${
                    isPrimaryHeroCard ? "border-white/15" : "border-[#E7E2D8]"
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      isPrimaryHeroCard ? "text-white/75" : "text-[#64748B]"
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {service.duration}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => openModal(service, e.currentTarget)}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      isPrimaryHeroCard
                        ? "bg-white text-[#0F3D3E] hover:bg-[#FAF9F6]"
                        : "bg-[#FAF9F6] text-[#134E4A] group-hover:bg-[#134E4A] group-hover:text-white"
                    }`}
                  >
                    <span>Ver detalles</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Concise Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F3D3E]/45 p-4 backdrop-blur-sm"
            onClick={() => setActiveService(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-[#E7E2D8] bg-[#FAF9F6] p-6 shadow-float sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full bg-[#F3EFE8] px-3 py-1 text-xs font-medium text-[#8A6B43]">
                    {activeService.tagline}
                  </span>
                  <h3
                    id="service-modal-title"
                    className="mt-3 font-serif text-2xl font-medium text-[#0F3D3E] sm:text-3xl"
                  >
                    {activeService.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActiveService(null)}
                  aria-label="Cerrar detalle del tratamiento"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E7E2D8] bg-white text-[#1E293B] transition-colors hover:bg-[#F3EFE8]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
                {activeService.fullDescription}
              </p>

              <ul className="mt-5 space-y-2.5 rounded-2xl border border-[#E7E2D8] bg-white p-5">
                {activeService.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#134E4A]"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#D8D0C3] bg-white px-5 py-2.5 text-sm font-medium text-[#1E293B] hover:border-[#134E4A]"
                >
                  Cerrar
                </button>
                <button
                  type="button"
                  onClick={() => handleBookService(activeService.id)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#134E4A] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F3D3E]"
                >
                  <Calendar className="h-4 w-4 text-[#C6A984]" aria-hidden="true" />
                  <span>Agendar con la Dra. Elsa</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
