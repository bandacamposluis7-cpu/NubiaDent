"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import {
  CLINIC_INFO,
  DENTAL_SERVICES,
  PREFERRED_DAYS,
  TIME_SLOTS,
  buildWhatsAppUrl,
} from "@/data/clinic";

interface BookingSectionProps {
  preselectedServiceId: string | null;
}

interface BookingFormState {
  serviceId: string;
  dayPreference: string;
  timeSlotId: string;
  patientName: string;
  phone: string;
}

function sanitizeText(input: string): string {
  return input
    .replace(/[<>`"'\\]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizePhone(input: string): string {
  return input.replace(/[^\d+\s-]/g, "").trim();
}

function validateName(name: string): string | null {
  const clean = sanitizeText(name);
  if (clean.length < 3) {
    return "Ingresa tu nombre completo (mínimo 3 caracteres).";
  }
  if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s.-]{3,60}$/.test(clean)) {
    return "Usa únicamente letras y espacios en tu nombre.";
  }
  return null;
}

function validatePeruvianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  const localNine =
    digits.startsWith("51") && digits.length === 11 ? digits.slice(2) : digits;

  if (!/^9\d{8}$/.test(localNine)) {
    return "Ingresa un número móvil válido de Perú (9 dígitos iniciando en 9).";
  }
  return null;
}

export function BookingSection({ preselectedServiceId }: BookingSectionProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const [form, setForm] = useState<BookingFormState>({
    serviceId: DENTAL_SERVICES[0].id,
    dayPreference: PREFERRED_DAYS[0],
    timeSlotId: TIME_SLOTS[0].id,
    patientName: "",
    phone: "",
  });

  useEffect(() => {
    if (preselectedServiceId) {
      setForm((prev) => ({ ...prev, serviceId: preselectedServiceId }));
      setConfirmed(false);
      setStep(2);
    }
  }, [preselectedServiceId]);

  const selectedService =
    DENTAL_SERVICES.find((s) => s.id === form.serviceId) ?? DENTAL_SERVICES[0];
  const selectedSlot =
    TIME_SLOTS.find((t) => t.id === form.timeSlotId) ?? TIME_SLOTS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeText(form.patientName);
    const cleanPhone = sanitizePhone(form.phone);

    const nameError = validateName(cleanName);
    const phoneError = validatePeruvianPhone(cleanPhone);

    if (nameError || phoneError) {
      setErrors({
        name: nameError ?? undefined,
        phone: phoneError ?? undefined,
      });
      return;
    }

    setErrors({});
    setForm((prev) => ({
      ...prev,
      patientName: cleanName,
      phone: cleanPhone,
    }));

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setConfirmed(true);
    }, 550);
  };

  const resetBooking = () => {
    setConfirmed(false);
    setStep(1);
    setErrors({});
    setForm((prev) => ({
      ...prev,
      patientName: "",
      phone: "",
    }));
  };

  const whatsappConfirmMessage = [
    `Hola Dra. Elsa (Nubia Dent Lima), deseo reservar una cita:`,
    `• Nombre: ${form.patientName}`,
    `• WhatsApp: ${form.phone}`,
    `• Motivo: ${selectedService.title}`,
    `• Preferencia: ${form.dayPreference} — ${selectedSlot.label} (${selectedSlot.range})`,
  ].join("\n");

  return (
    <section id="agendar" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left direct CTA column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6B43]">
              Da el Primer Paso Hoy
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#0F3D3E] sm:text-4xl">
              Agenda tu cita directo con la Dra. Elsa
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Reserva en dos pasos rápidos y coordina tu horario exacto por
              WhatsApp sin esperas ni trámites largos.
            </p>

            <div className="mt-7 space-y-4 rounded-3xl border border-[#E7E2D8] bg-white p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#134E4A]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#0F3D3E]">
                    Sin compromisos ni presiones
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                    Conversamos tu caso con honestidad y decides con tranquilidad.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#E7E2D8] pt-4">
                <MessageCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8A6B43]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#0F3D3E]">
                    ¿Prefieres escribir directo?
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      "Hola Dra. Elsa, me gustaría agendar una cita en Nubia Dent."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-semibold text-[#134E4A] underline decoration-[#C6A984] underline-offset-4"
                  >
                    WhatsApp {CLINIC_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right fast 2-step booking card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E7E2D8] bg-white p-6 shadow-soft sm:p-8">
              {!confirmed ? (
                <>
                  <div
                    className="mb-7 flex items-center gap-6 border-b border-[#E7E2D8] pb-4"
                    aria-label="Progreso de reserva"
                  >
                    {[
                      { num: 1, label: "1. Qué necesitas y horario" },
                      { num: 2, label: "2. Tu nombre y WhatsApp" },
                    ].map((item) => {
                      const active = step === item.num;
                      const done = step > item.num;
                      return (
                        <button
                          key={item.num}
                          type="button"
                          onClick={() => {
                            if (item.num < step) setStep(1);
                          }}
                          disabled={item.num > step}
                          className={`text-xs font-semibold transition-colors sm:text-sm disabled:cursor-default ${
                            active || done ? "text-[#0F3D3E]" : "text-[#64748B]"
                          }`}
                        >
                          <span
                            className={`mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                              active
                                ? "bg-[#134E4A] text-white"
                                : done
                                ? "bg-[#C6A984] text-[#0F3D3E]"
                                : "bg-[#FAF9F6] text-[#64748B]"
                            }`}
                          >
                            {done ? "✓" : item.num}
                          </span>
                          {item.label}
                        </button>
                      );
                    })}
                  </div>

                  <form onSubmit={handleSubmit} noValidate>
                    <AnimatePresence mode="wait">
                      {step === 1 && (
                        <motion.div
                          key="step-1"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                        >
                          <h3 className="font-serif text-2xl font-medium text-[#0F3D3E]">
                            Elige el motivo y tu horario ideal
                          </h3>

                          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                            {DENTAL_SERVICES.map((service) => {
                              const selected = form.serviceId === service.id;
                              return (
                                <button
                                  key={service.id}
                                  type="button"
                                  onClick={() =>
                                    setForm((prev) => ({
                                      ...prev,
                                      serviceId: service.id,
                                    }))
                                  }
                                  aria-pressed={selected}
                                  className={`rounded-2xl border px-4 py-3 text-left transition-all ${
                                    selected
                                      ? "border-[#134E4A] bg-[#FAF9F6] shadow-sm ring-1 ring-[#134E4A]"
                                      : "border-[#E7E2D8] bg-white hover:border-[#C6A984]"
                                  }`}
                                >
                                  <p className="text-sm font-semibold text-[#0F3D3E]">
                                    {service.title}
                                  </p>
                                  <p className="mt-0.5 text-xs text-[#64748B]">
                                    {service.tagline}
                                  </p>
                                </button>
                              );
                            })}
                          </div>

                          <div className="mt-6 grid gap-5 sm:grid-cols-2">
                            <div>
                              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8A6B43]">
                                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                                ¿Cuándo te gustaría?
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {PREFERRED_DAYS.map((day) => {
                                  const selected = form.dayPreference === day;
                                  return (
                                    <button
                                      key={day}
                                      type="button"
                                      onClick={() =>
                                        setForm((prev) => ({
                                          ...prev,
                                          dayPreference: day,
                                        }))
                                      }
                                      aria-pressed={selected}
                                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                                        selected
                                          ? "border-[#134E4A] bg-[#134E4A] text-white"
                                          : "border-[#D8D0C3] bg-white text-[#1E293B] hover:border-[#134E4A]"
                                      }`}
                                    >
                                      {day}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            <div>
                              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8A6B43]">
                                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                Turno preferido
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {TIME_SLOTS.map((slot) => {
                                  const selected = form.timeSlotId === slot.id;
                                  return (
                                    <button
                                      key={slot.id}
                                      type="button"
                                      onClick={() =>
                                        setForm((prev) => ({
                                          ...prev,
                                          timeSlotId: slot.id,
                                        }))
                                      }
                                      aria-pressed={selected}
                                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                                        selected
                                          ? "border-[#134E4A] bg-[#134E4A] text-white"
                                          : "border-[#D8D0C3] bg-white text-[#1E293B] hover:border-[#134E4A]"
                                      }`}
                                    >
                                      {slot.label}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>

                          <div className="mt-7 flex justify-end">
                            <button
                              type="button"
                              onClick={() => setStep(2)}
                              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#134E4A] px-7 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F3D3E]"
                            >
                              <span>Siguiente paso</span>
                              <ArrowRight
                                className="h-4 w-4 text-[#C6A984]"
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {step === 2 && (
                        <motion.div
                          key="step-2"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                        >
                          <h3 className="font-serif text-2xl font-medium text-[#0F3D3E]">
                            ¿A nombre de quién reservamos?
                          </h3>
                          <p className="mt-1 text-xs text-[#64748B]">
                            Cita con la Dra. Elsa ·{" "}
                            <strong className="text-[#0F3D3E]">
                              {selectedService.title}
                            </strong>{" "}
                            · {form.dayPreference} ({selectedSlot.label})
                          </p>

                          <div className="mt-5 space-y-4">
                            <div>
                              <label
                                htmlFor="booking-name"
                                className="block text-xs font-semibold text-[#1E293B]"
                              >
                                Nombre y apellido *
                              </label>
                              <div className="relative mt-1.5">
                                <User
                                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                                  aria-hidden="true"
                                />
                                <input
                                  id="booking-name"
                                  type="text"
                                  required
                                  maxLength={60}
                                  autoComplete="name"
                                  placeholder="Ej. Luciana Benavides"
                                  value={form.patientName}
                                  onChange={(e) => {
                                    setForm((prev) => ({
                                      ...prev,
                                      patientName: e.target.value,
                                    }));
                                    if (errors.name) {
                                      setErrors((prev) => ({
                                        ...prev,
                                        name: undefined,
                                      }));
                                    }
                                  }}
                                  aria-invalid={Boolean(errors.name)}
                                  aria-describedby={
                                    errors.name ? "booking-name-error" : undefined
                                  }
                                  className="w-full rounded-xl border border-[#D8D0C3] bg-[#FAF9F6] py-3 pr-4 pl-10 text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#134E4A] focus:bg-white focus:outline-none"
                                />
                              </div>
                              {errors.name && (
                                <p
                                  id="booking-name-error"
                                  role="alert"
                                  className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                                >
                                  {errors.name}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="booking-phone"
                                className="block text-xs font-semibold text-[#1E293B]"
                              >
                                Tu número de WhatsApp (Lima, Perú) *
                              </label>
                              <div className="relative mt-1.5">
                                <Phone
                                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                                  aria-hidden="true"
                                />
                                <input
                                  id="booking-phone"
                                  type="tel"
                                  required
                                  maxLength={16}
                                  autoComplete="tel"
                                  placeholder="Ej. 987 654 321"
                                  value={form.phone}
                                  onChange={(e) => {
                                    setForm((prev) => ({
                                      ...prev,
                                      phone: e.target.value,
                                    }));
                                    if (errors.phone) {
                                      setErrors((prev) => ({
                                        ...prev,
                                        phone: undefined,
                                      }));
                                    }
                                  }}
                                  aria-invalid={Boolean(errors.phone)}
                                  aria-describedby={
                                    errors.phone ? "booking-phone-error" : undefined
                                  }
                                  className="w-full rounded-xl border border-[#D8D0C3] bg-[#FAF9F6] py-3 pr-4 pl-10 text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#134E4A] focus:bg-white focus:outline-none"
                                />
                              </div>
                              {errors.phone && (
                                <p
                                  id="booking-phone-error"
                                  role="alert"
                                  className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                                >
                                  {errors.phone}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="mt-7 flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setStep(1)}
                              disabled={submitting}
                              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#D8D0C3] bg-white px-5 py-2.5 text-sm font-medium text-[#1E293B] hover:border-[#134E4A] disabled:opacity-50"
                            >
                              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                              <span>Atrás</span>
                            </button>

                            <button
                              type="submit"
                              disabled={submitting}
                              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#134E4A] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0F3D3E] disabled:opacity-75"
                            >
                              {submitting ? (
                                <>
                                  <Loader2
                                    className="h-4 w-4 animate-spin text-[#C6A984]"
                                    aria-hidden="true"
                                  />
                                  <span>Preparando...</span>
                                </>
                              ) : (
                                <>
                                  <span>Confirmar mi cita</span>
                                  <ArrowRight
                                    className="h-4 w-4 text-[#C6A984]"
                                    aria-hidden="true"
                                  />
                                </>
                              )}
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-4 text-center sm:py-6"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#134E4A] text-white">
                    <CheckCircle2
                      className="h-7 w-7 text-[#C6A984]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-medium text-[#0F3D3E] sm:text-3xl">
                    ¡Listo, {form.patientName}! Confirma tu hora por WhatsApp
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#64748B]">
                    Solo un clic más para enviar tus datos directamente al WhatsApp
                    de la Dra. Elsa y confirmar tu horario.
                  </p>

                  <div className="mx-auto mt-6 max-w-md space-y-2 rounded-2xl border border-[#E7E2D8] bg-[#FAF9F6] p-5 text-left text-xs">
                    <p>
                      <span className="font-semibold text-[#8A6B43]">Motivo:</span>{" "}
                      <span className="font-medium text-[#0F3D3E]">
                        {selectedService.title}
                      </span>
                    </p>
                    <p>
                      <span className="font-semibold text-[#8A6B43]">Horario:</span>{" "}
                      <span className="font-medium text-[#0F3D3E]">
                        {form.dayPreference} · {selectedSlot.label} ({selectedSlot.range})
                      </span>
                    </p>
                    <p>
                      <span className="font-semibold text-[#8A6B43]">WhatsApp:</span>{" "}
                      <span className="font-medium text-[#0F3D3E]">{form.phone}</span>
                    </p>
                  </div>

                  <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(whatsappConfirmMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#134E4A] px-7 py-3 text-sm font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-[#0F3D3E] sm:w-auto"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[#C6A984]"
                        aria-hidden="true"
                      />
                      <span>Enviar a WhatsApp ({CLINIC_INFO.whatsappLocal})</span>
                    </a>

                    <button
                      type="button"
                      onClick={resetBooking}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#D8D0C3] bg-white px-5 py-2.5 text-sm font-medium text-[#1E293B] hover:border-[#134E4A]"
                    >
                      Cambiar datos
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
