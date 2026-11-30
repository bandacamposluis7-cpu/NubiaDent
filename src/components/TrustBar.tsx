"use client";

import { motion } from "framer-motion";
import { CalendarCheck, Feather, HeartHandshake, MessageCircle } from "lucide-react";
import { TRUST_HIGHLIGHTS } from "@/data/clinic";

const ICONS = [HeartHandshake, Feather, CalendarCheck, MessageCircle];

export function TrustBar() {
  return (
    <section
      aria-label="Por qué elegir Nubia Dent"
      className="border-y border-[#E7E2D8] bg-white/80 py-9"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_HIGHLIGHTS.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.38, delay: idx * 0.05 }}
                className="flex items-start gap-3.5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#C6A984]/40 bg-[#FAF9F6] text-[#134E4A]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-[#0F3D3E]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
