"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PerspectiveGrid } from "@/components/effects/PerspectiveGrid";

const faqs = [
  {
    q: "How secure is Flavvles?",
    a: "Flavvles is built with security-first architecture. All data is encrypted at rest and in transit, we follow OWASP best practices, and the platform undergoes regular security assessments. We practice what we preach.",
  },
  {
    q: "How does AI triage work and is it accurate?",
    a: "Our AI analyzes vulnerability reports in real-time, classifying severity, checking scope, detecting duplicates, and generating explanations. The model is trained on thousands of real-world security reports with over 94% accuracy on severity classification.",
  },
  {
    q: "What currencies and payment methods are supported?",
    a: "We support GHS, NGN, KES, and USD through Flutterwave, Paystack, and local bank integrations. Payouts are processed within 7 days for Fast-Payer verified programs.",
  },
  {
    q: "Is our vulnerability data used to train AI models?",
    a: "No. Your vulnerability data is never used to train external models. AI triage runs on dedicated infrastructure and your data remains strictly confidential and isolated.",
  },
  {
    q: "How quickly can we launch a bug bounty program?",
    a: "With our Program-in-a-Box templates, African SMEs can go from zero to a fully-launched bug bounty in under 5 minutes. We provide pre-configured templates for fintechs, telcos, and e-commerce platforms.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <ScrollReveal delay={index * 0.08}>
      <div
        className="border-b border-card-border last:border-b-0"
      >
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between py-5 px-1 text-left cursor-pointer group"
        >
          <span className="text-[15px] text-text-primary font-medium pr-8 group-hover:text-celadon transition-colors">
            {q}
          </span>
          <span className={`text-celadon text-xl shrink-0 transition-transform duration-300 ${open ? "rotate-45" : ""}`}>
            +
          </span>
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <p className="text-sm text-text-secondary leading-relaxed pb-5 px-1">
                {a}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ScrollReveal>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="py-28 px-6 lg:px-8 relative overflow-hidden">
      <div className="section-divider absolute top-0 inset-x-0" />
      <PerspectiveGrid fadeTop />

      <div className="max-w-2xl mx-auto relative z-10">
        <ScrollReveal>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary text-center mb-14">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        <div className="bg-card-bg/60 backdrop-blur-sm rounded-2xl border border-card-border p-6 md:p-8">
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
