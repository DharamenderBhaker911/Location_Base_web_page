// src/app/layout.js
// This is the main layout file for your app.
// The global CSS file is imported here, which applies Tailwind styles to the entire site.

import "./globals.css";
import { Inter } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeProvider } from "../components/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Digital Marketing Groups by City",
  description: "Find and join the best digital marketing WhatsApp groups in your city.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Footer />
      </body>
    </html>
  );
}
