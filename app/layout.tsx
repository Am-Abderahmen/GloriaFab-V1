import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GloriaFab — Textile Manufacturing Tunisia",
  description: "GloriaFab, atelier de confection textile en Tunisie.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
