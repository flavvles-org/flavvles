"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type Role = "company" | "hacker" | null;

export function WaitlistSection() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!role) {
      setErrorMsg("Please select whether you're a company or a hacker.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  }

  return (
    <section id="waitlist" className="py-28 px-6 lg:px-8 relative">
      <div className="section-divider absolute top-0 inset-x-0" />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-celadon/[0.02] rounded-full blur-[120px]" />

      <div className="max-w-lg mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-card-border bg-card-bg/60 mb-6">
              <div className="w-1 h-1 rounded-full bg-celadon" />
              <span className="text-xs text-text-secondary tracking-wide uppercase">Early Access</span>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-4">
              Get early access
            </h2>
            <p className="text-base text-text-secondary">
              Join the waitlist and be first to experience flawless security.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="p-8 rounded-2xl bg-card-bg border border-card-border">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6"
                >
                  <div className="w-14 h-14 rounded-2xl bg-celadon/[0.08] border border-celadon/10 flex items-center justify-center mx-auto mb-5">
                    <svg className="w-7 h-7 text-celadon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    You&apos;re on the list
                  </h3>
                  <p className="text-sm text-text-secondary">
                    We&apos;ll be in touch when it&apos;s time to go flawless.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  {/* Role toggle */}
                  <div>
                    <label className="block text-sm text-text-secondary mb-2.5">
                      I am a...
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {(["company", "hacker"] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRole(r)}
                          className={`py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                            role === r
                              ? "bg-celadon/90 text-dark-bg"
                              : "bg-dark-bg border border-card-border text-text-secondary hover:border-celadon/20"
                          }`}
                        >
                          {r === "company" ? "Company" : "Security Researcher"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm text-text-secondary mb-2.5"
                    >
                      Email address
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-dark-bg border border-card-border text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-celadon/30 focus:ring-1 focus:ring-celadon/20 transition-colors"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-red-400/80 text-sm">{errorMsg}</p>
                  )}

                  <Button
                    type="submit"
                    isLoading={status === "loading"}
                    className="w-full"
                    size="lg"
                  >
                    Join the Waitlist
                  </Button>

                  <p className="text-text-muted text-xs text-center">
                    No spam, ever. We&apos;ll only reach out when something important happens.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
