"use client";

import { motion } from "framer-motion";
import { Calendar, HeartHandshake, MessageCircle } from "lucide-react";
import { CARE_PROMISES, CLINIC_INFO, buildWhatsAppUrl } from "@/data/clinic";
import { SmartImage } from "@/components/SmartImage";

export function SpecialistsSection() {
  const scrollToBooking = () => {
    const el = document.getElementById("agendar");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="dra-elsa" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Calm private studio image */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border border-[#E7E2D8] bg-white p-3 shadow-soft">
              <div className="aspect-[4/4.3] overflow-hidden rounded-[1.35rem] bg-[#F3EFE8]">
                <SmartImage
                  src={CLINIC_INFO.clinicImage}
                  alt="Consultorio privado y luminoso de la Dra. Elsa en Nubia Dent Lima"
                  fallbackLabel="Nubia Dent · Consultorio Privado"
                />
              </div>
              <div className="mt-3 rounded-2xl border border-[#E7E2D8] bg-[#FAF9F6] px-4 py-3.5">
                <p className="font-serif text-lg font-medium text-[#0F3D3E]">
                  Un espacio tranquilo solo para ti
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  Sin salas llenas ni prisas: cada cita tiene su tiempo exclusivo con
                  la Dra. Elsa.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Direct persuasive promises */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F3EFE8] px-3.5 py-1.5 text-xs font-semibold text-[#8A6B43]">
              <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tu experiencia con la Dra. Elsa</span>
            </div>

            <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-[#0F3D3E] sm:text-4xl">
              ¿Por qué te sentirás en confianza desde tu primera visita?
            </h2>

            <div className="mt-7 space-y-4">
              {CARE_PROMISES.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-4 rounded-2xl border border-[#E7E2D8] bg-white p-5 transition-colors hover:border-[#C6A984]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#134E4A] font-serif text-sm font-semibold text-[#C6A984]">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#0F3D3E]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#64748B]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={scrollToBooking}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#134E4A] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0F3D3E]"
              >
                <Calendar className="h-4 w-4 text-[#C6A984]" aria-hidden="true" />
                <span>Separar mi cita ahora</span>
              </button>
              <a
                href={buildWhatsAppUrl(
                  "Hola Dra. Elsa, tengo una consulta y me gustaría agendar una cita."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#D8D0C3] bg-white px-6 py-3 text-sm font-semibold text-[#0F3D3E] transition-colors hover:border-[#134E4A]"
              >
                <MessageCircle className="h-4 w-4 text-[#134E4A]" aria-hidden="true" />
                <span>Preguntar por WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
