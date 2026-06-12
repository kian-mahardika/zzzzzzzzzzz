import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Warning Capsule Prototype",
  description: "Interactive mobile prototype for Warning Capsule, Vercel-ready Next.js App Router project."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
