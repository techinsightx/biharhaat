import { Noto_Serif_Devanagari, Mukta } from "next/font/google";

export const display = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["300", "400", "600"],
  variable: "--font-display",
  display: "swap",
});

export const body = Mukta({
  subsets: ["devanagari", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});