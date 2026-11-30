"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/clinic";
import { NubiaDentLogo } from "@/components/NubiaDentLogo";

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLinkSelect = () => {
    setMobileOpen(false);
  };

  const handleBookFromMobile = () => {
    setMobileOpen(false);
    onBookClick();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto max-w-6xl rounded-2xl border transition-all duration-300 ${
          scrolled
            ? "glass-nav border-[#E7E2D8] shadow-card"
            : "glass-nav border-[#E7E2D8]/70 shadow-sm"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 sm:px-6">
          <a
            href="#inicio"
            aria-label="Nubia Dent, ir al inicio"
            className="rounded-xl transition-opacity hover:opacity-90"
          >
            <NubiaDentLogo />
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#1E293B] transition-colors hover:text-[#134E4A]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#agendar"
              onClick={(e) => {
                e.preventDefault();
                onBookClick();
              }}
              className="hidden items-center gap-2 rounded-full bg-[#134E4A] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0F3D3E] sm:inline-flex"
            >
              <Calendar className="h-4 w-4 text-[#C6A984]" aria-hidden="true" />
              <span>Agendar Cita</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7E2D8] bg-white/80 text-[#0F3D3E] transition-colors hover:bg-white lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden border-t border-[#E7E2D8]/80 lg:hidden"
            >
              <nav
                aria-label="Menú móvil"
                className="flex flex-col gap-1 px-4 py-4 sm:px-6"
              >
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkSelect}
                    className="rounded-xl px-3 py-3 text-base font-medium text-[#1E293B] transition-colors hover:bg-[#F3EFE8] hover:text-[#134E4A]"
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={handleBookFromMobile}
                  className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#134E4A] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0F3D3E]"
                >
                  <Calendar className="h-4 w-4 text-[#C6A984]" aria-hidden="true" />
                  <span>Agendar Cita</span>
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
