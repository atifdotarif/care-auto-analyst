import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Care Auto-Analyst — AI Decision Briefs for Care Ops",
  description:
    "An AI analyst that reads customer-care contact data, surfaces patterns, and writes a ranked decision brief of automation opportunities.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
