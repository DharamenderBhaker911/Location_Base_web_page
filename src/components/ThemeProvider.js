// src/components/ThemeProvider.js
"use client"; // Client component zaruri hai, kyunki yeh user ke actions par depend karta hai

import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children }) {
  // attribute="class" batata hai ki theme change hone par <html> tag mein "dark" class lagegi
  return <NextThemesProvider attribute="class">{children}</NextThemesProvider>;
}
