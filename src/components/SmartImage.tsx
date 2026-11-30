"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

/**
 * Renders editorial photography with graceful branded fallback when offline or blocked.
 */
export function SmartImage({
  src,
  alt,
  className = "",
  priority = false,
  fallbackLabel = "Nubia Dent · Lima",
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFE9DF] via-[#FAF9F6] to-[#DCE7E4] p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C6A984]/40 bg-white/80 text-[#134E4A] shadow-sm">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-serif text-base font-medium text-[#0F3D3E]">
          {fallbackLabel}
        </p>
        <p className="mt-1 max-w-[22ch] text-xs text-[#64748B]">
          Odontología Estética &amp; Bienestar
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
