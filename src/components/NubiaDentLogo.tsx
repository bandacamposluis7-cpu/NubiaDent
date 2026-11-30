import { useId } from "react";

interface NubiaDentLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

/**
 * Brand emblem inspired by Nubia Dent's cloud-and-tooth identity in deep sage teal and champagne gold.
 */
export function NubiaDentLogo({
  inverted = false,
  compact = false,
}: NubiaDentLogoProps) {
  const uid = useId();
  const cloudGradId = `cloudGrad-${uid}`;
  const toothGradId = `toothGrad-${uid}`;

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 88 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? "h-9 w-12 shrink-0" : "h-10 w-14 shrink-0"}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={cloudGradId} x1="8" y1="12" x2="72" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#134E4A" />
            <stop offset="55%" stopColor="#0F3D3E" />
            <stop offset="100%" stopColor="#4A8B87" />
          </linearGradient>
          <linearGradient id={toothGradId} x1="42" y1="14" x2="66" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9ED4CB" />
            <stop offset="100%" stopColor="#6AAEA7" />
          </linearGradient>
        </defs>

        {/* Cloud backdrop */}
        <path
          d="M23 49H66.5C73.9 49 79.5 43.3 79.5 36.2C79.5 29.9 75 24.7 69 23.6C67.4 13.7 58.9 6.5 48.6 6.5C39.9 6.5 32.5 11.7 29.3 19.2C27.5 18.4 25.5 18 23.4 18C14.9 18 8 24.9 8 33.5C8 42.1 14.7 49 23 49Z"
          fill={`url(#${cloudGradId})`}
          stroke="#C6A984"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Soft inner cloud curve */}
        <path
          d="M23.5 27.5C27.5 26 32.5 27.2 35.5 30.5"
          stroke="#C6A984"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Stylized tooth nestled inside cloud */}
        <path
          d="M45.5 16.5C41.2 16.5 38 19.7 38 24.4C38 29.8 40.2 34.4 41.5 41.8C42 44.5 43.5 46.2 45.2 46.2C47.1 46.2 48.2 43.6 49.4 40.3C50.2 38 51.3 37.2 52.5 37.2C53.7 37.2 54.8 38 55.6 40.3C56.8 43.6 57.9 46.2 59.8 46.2C61.5 46.2 63 44.5 63.5 41.8C64.8 34.4 67 29.8 67 24.4C67 19.7 63.8 16.5 59.5 16.5C56.7 16.5 54.7 18.1 52.5 18.1C50.3 18.1 48.3 16.5 45.5 16.5Z"
          fill={`url(#${toothGradId})`}
          stroke="#C6A984"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg tracking-wide sm:text-xl ${
            inverted ? "text-white" : "text-[#0F3D3E]"
          }`}
        >
          <strong className="font-semibold">NUBIA</strong>{" "}
          <span className="font-normal">DENT</span>
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] font-medium uppercase tracking-[0.22em] ${
              inverted ? "text-[#C6A984]" : "text-[#8A6B43]"
            }`}
          >
            Odontología Integral
          </span>
        )}
      </span>
    </span>
  );
}
