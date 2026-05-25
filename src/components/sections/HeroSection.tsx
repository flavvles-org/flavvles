"use client";
import Image from "next/image";
import { MatrixRain } from "@/components/effects/MatrixRain";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-bg" />

      {/* Matrix Rain Effect */}
      <MatrixRain />

      {/* Glow orb */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-celadon/[0.04] blur-[180px]" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-24 pb-32">
        {/* Logo */}
        <div className="mb-8">
          <Image
            src="/logo.png"
            alt="Flavvles Logo"
            width={80}
            height={80}
            priority
            className="mx-auto w-16 h-16 md:w-20 md:h-20 drop-shadow-[0_0_60px_rgba(174,246,199,0.3)]"
          />
        </div>

        {/* Headline */}
        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[80px] font-semibold text-text-primary leading-[1.05] mb-6 tracking-tight">
          The Premier{" "}
          <span className="text-shimmer font-bold">AI-Powered</span>
          <br />
          Security Platform
        </h1>

        {/* Subtitle */}
        <p className="text-[15px] sm:text-base text-text-secondary max-w-xl mx-auto mb-8 leading-relaxed">
          Your trusted partner in vulnerability discovery, AI-powered triage,
          and continuous security monitoring across Africa.
        </p>

        {/* Status badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm mb-10">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
          <span className="text-xs text-text-secondary tracking-wide">
            Now accepting early access signups
          </span>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="#waitlist" size="lg">
            Request Early Access
          </Button>
          <Button href="#about" variant="secondary" size="lg" showArrow={false}>
            Learn More
          </Button>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-bg to-transparent z-[5]" />
    </section>
  );
}
