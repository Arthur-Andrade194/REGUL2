import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "REGUL — Regulatory incident assessment",
  description: "A structured, privacy-conscious workspace for preliminary EU regulatory incident assessments.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
