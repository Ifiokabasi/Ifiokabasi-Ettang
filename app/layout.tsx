// src/app/layout.tsx

import type { Metadata } from "next";
import "../app/styles/globals.css";

export const metadata: Metadata = {
  title: "Ifiokabasi Ettang — Visual Journalist & Documentary Storyteller",
  description:
    "Exploring society, culture, and belief systems through documentary storytelling.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
