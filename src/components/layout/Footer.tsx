import Image from "next/image";
import { PerspectiveGrid } from "@/components/effects/PerspectiveGrid";

export function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <div className="section-divider" />
      <PerspectiveGrid fadeTop />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5 mb-4">
              <Image src="/logo.png" alt="Flavvles" width={28} height={28} />
              <span className="font-heading text-base font-bold text-text-primary tracking-wider">
                flavvles
              </span>
            </div>
            <p className="text-sm text-text-muted leading-relaxed mb-4 max-w-xs">
              End-to-end security platform for vulnerability discovery, AI triage, and continuous monitoring.
            </p>
            <a href="mailto:hello@flavvles.com" className="text-sm text-celadon hover:underline">
              hello@flavvles.com
            </a>
          </div>

          {/* Links */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-medium text-text-secondary mb-4 uppercase tracking-wider">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "#about", label: "About" },
                { href: "#features-companies", label: "Features" },
                { href: "#ai-powered", label: "AI Systems" },
                { href: "#faq", label: "FAQs" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-text-muted hover:text-text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-medium text-text-secondary mb-4 uppercase tracking-wider">
              Community
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "#features-hackers", label: "For Hackers" },
                { href: "#community", label: "Security Hubs" },
                { href: "#community", label: "Events" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-text-muted hover:text-text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-medium text-text-secondary mb-4 uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><span className="text-text-muted">Careers</span></li>
              <li><span className="text-text-muted">Blog</span></li>
              <li><span className="text-text-muted">Pricing</span></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-medium text-text-secondary mb-4 uppercase tracking-wider">
              Connect
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><span className="text-text-muted">Twitter/X</span></li>
              <li><span className="text-text-muted">LinkedIn</span></li>
              <li><span className="text-text-muted">Discord</span></li>
            </ul>
          </div>
        </div>

        <div className="section-divider mt-12 mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} Flavvles. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-text-muted">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
