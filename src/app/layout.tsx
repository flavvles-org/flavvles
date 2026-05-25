import type { Metadata } from "next";
import { inter, cormorant } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flavvles | Africa's AI-Powered Bug Bounty Platform",
  description:
    "Flawless security, powered by Africa's best hackers and AI. Join the waitlist for the continent's first AI-driven bug bounty aggregator.",
  openGraph: {
    title: "Flavvles | Africa's AI-Powered Bug Bounty Platform",
    description:
      "Flawless security, powered by Africa's best hackers and AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
