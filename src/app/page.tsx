"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustBar } from "@/components/TrustBar";
import { ServicesBento } from "@/components/ServicesBento";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { SpecialistsSection } from "@/components/SpecialistsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(
    null
  );

  const scrollToBooking = () => {
    const el = document.getElementById("agendar");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectServiceForBooking = (serviceId: string) => {
    setPreselectedServiceId(serviceId);
    scrollToBooking();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#FAF9F6] text-[#1E293B]">
        <Navbar onBookClick={scrollToBooking} />
        <main>
          <HeroSection onBookClick={scrollToBooking} />
          <TrustBar />
          <ServicesBento
            onSelectServiceForBooking={handleSelectServiceForBooking}
          />
          <BeforeAfterSlider />
          <SpecialistsSection />
          <TestimonialsSection />
          <BookingSection preselectedServiceId={preselectedServiceId} />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </MotionConfig>
  );
}
