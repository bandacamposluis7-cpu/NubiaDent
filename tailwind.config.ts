import type { Config } from "tailwindcss";

const rootDir = __dirname.replace(/\\/g, "/");

const config: Config = {
  content: [
    `${rootDir}/src/pages/**/*.{js,ts,jsx,tsx,mdx}`,
    `${rootDir}/src/components/**/*.{js,ts,jsx,tsx,mdx}`,
    `${rootDir}/src/app/**/*.{js,ts,jsx,tsx,mdx}`,
  ],
  theme: {
    extend: {
      colors: {
        alabaster: "#FAF9F6",
        spa: {
          white: "#FFFFFF",
          cream: "#F3EFE8",
          primary: "#134E4A",
          deep: "#0F3D3E",
          champagne: "#C6A984",
          champagneDark: "#8A6B43",
          charcoal: "#1E293B",
          slate: "#64748B",
          border: "#E7E2D8",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 50px -20px rgba(15, 61, 62, 0.10)",
        card: "0 10px 35px -15px rgba(30, 41, 59, 0.08)",
        float: "0 24px 60px -18px rgba(15, 61, 62, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
