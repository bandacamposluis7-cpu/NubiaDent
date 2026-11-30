"use client";

import { MessageCircle } from "lucide-react";
import { CLINIC_INFO, buildWhatsAppUrl } from "@/data/clinic";

export function WhatsAppFloat() {
  const url = buildWhatsAppUrl(
    `Hola ${CLINIC_INFO.name} Lima, me gustaría agendar una cita de valoración.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chatear por WhatsApp con Nubia Dent al ${CLINIC_INFO.whatsappDisplay}`}
      className="group fixed right-5 bottom-5 z-30 inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#C6A984]/60 bg-[#134E4A] px-4 py-2.5 text-sm font-semibold text-white shadow-float transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0F3D3E]"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C6A984] text-[#0F3D3E]">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
