"use client";

import {
  ArrowRight,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { CLINIC_INFO, NAV_LINKS, buildWhatsAppUrl } from "@/data/clinic";
import { NubiaDentLogo } from "@/components/NubiaDentLogo";

export function Footer() {
  return (
    <footer className="border-t border-[#0F3D3E]/20 bg-[#0F3D3E] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & direct contact */}
          <div className="lg:col-span-4">
            <NubiaDentLogo inverted />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              Consultorio dental personal de la{" "}
              <strong className="font-semibold text-white">Dra. Elsa</strong> en{" "}
              {CLINIC_INFO.city}, {CLINIC_INFO.country}. Atención directa 1 a 1 para
              cuidar tu sonrisa con calma y sin dolor.
            </p>

            <div className="mt-5 space-y-2.5 text-sm">
              <a
                href={buildWhatsAppUrl(
                  "Hola Dra. Elsa (Nubia Dent Lima), deseo agendar una cita."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white/90 transition-colors hover:text-[#C6A984]"
              >
                <Phone className="h-4 w-4 text-[#C6A984]" aria-hidden="true" />
                <span>WhatsApp: {CLINIC_INFO.whatsappDisplay}</span>
              </a>

              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="flex items-center gap-2.5 text-white/90 transition-colors hover:text-[#C6A984]"
              >
                <Mail className="h-4 w-4 text-[#C6A984]" aria-hidden="true" />
                <span>{CLINIC_INFO.email}</span>
              </a>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Nubia Dent"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors hover:border-[#C6A984] hover:text-[#C6A984]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de Nubia Dent"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors hover:border-[#C6A984] hover:text-[#C6A984]"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl("Hola Dra. Elsa, quiero agendar una consulta.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de Nubia Dent"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors hover:border-[#C6A984] hover:text-[#C6A984]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation & hours */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-4">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A984]">
                Navegación
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#C6A984]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#agendar"
                    className="transition-colors hover:text-[#C6A984]"
                  >
                    Agendar Cita
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A984]">
                Horarios
              </h3>
              <div className="mt-4 flex items-start gap-2 text-sm text-white/80">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A984]"
                  aria-hidden="true"
                />
                <div>
                  <p>{CLINIC_INFO.hoursWeek}</p>
                  <p className="mt-1">{CLINIC_INFO.hoursSat}</p>
                  <p className="mt-1.5 text-xs text-white/55">
                    Lima · Atención con cita previa
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Conversion CTA Card */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-white/15 bg-white/5 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A984]">
                ¿Lista para empezar?
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-white">
                Reserva tu evaluación con la Dra. Elsa
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/75">
                Escríbenos por WhatsApp y te confirmamos los horarios disponibles de
                esta semana en Lima.
              </p>

              <a
                href={buildWhatsAppUrl(
                  "Hola Dra. Elsa, quiero consultar horarios disponibles para una cita en Nubia Dent Lima."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#C6A984] px-5 py-2.5 text-sm font-semibold text-[#0F3D3E] transition-colors hover:bg-[#d6bc9a]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Agendar por WhatsApp</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-7 text-xs text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Nubia Dent · Dra. Elsa — Odontología
            Integral.
          </p>
          <p>Lima, Perú</p>
        </div>
      </div>
    </footer>
  );
}
