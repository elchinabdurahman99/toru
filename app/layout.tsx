import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ToruDeabi24 — Plumbing, Electrical & Home Services | 24/7 Emergency",
  description: "Fast plumbing, electrical, renovation & cleaning services. 60-min emergency response. 500+ happy clients. Free quote.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Dosis:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "'Dosis', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
