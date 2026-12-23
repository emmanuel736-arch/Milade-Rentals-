import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Milade Rentals | Events & Decorations",
  description:
    "Professional canopy rentals, wedding decorations and event planning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
