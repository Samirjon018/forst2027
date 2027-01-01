import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FROST28 — 2028 Countdown & Wishes",
  description:
    "2028-yilni kutib olish sahifasi: taymer, mushakbozlik, tilaklar devori va tabrik kartochkalari.",
  openGraph: {
    title: "FROST28 — 2028 Countdown & Wishes",
    description:
      "2028-yilni kutib olish sahifasi: taymer, mushakbozlik, tilaklar devori va tabrik kartochkalari.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}