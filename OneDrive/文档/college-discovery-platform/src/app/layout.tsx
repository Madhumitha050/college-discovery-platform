import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "College Discovery Platform",
  description: "Find and compare colleges",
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