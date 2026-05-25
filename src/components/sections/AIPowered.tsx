"use client";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

/* Mini UI mockups rendered as styled divs */
function TriageMockup() {
  return (
    <div className="rounded-xl bg-dark-bg border border-card-border p-4 space-y-3">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-celadon" />
        <span className="text-[10px] text-celadon font-mono">Vulnerability Report</span>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-[10px] text-text-muted">Severity</span>
          <span className="text-[10px] text-red-400 font-mono">Critical</span>
        </div>
        <div className="w-full h-1.5 bg-card-border rounded-full overflow-hidden">
          <div className="w-[85%] h-full bg-gradient-to-r from-celadon to-celadon/60 rounded-full" />
        </div>
        <div className="flex justify-between">
          <span className="text-[10px] text-text-muted">Confidence</span>
          <span className="text-[10px] text-celadon font-mono">94%</span>
        </div>
      </div>
      <div className="flex gap-2 pt-1">
        <div className="px-2 py-0.5 rounded bg-celadon/10 text-[9px] text-celadon">IDOR</div>
        <div className="px-2 py-0.5 rounded bg-celadon/10 text-[9px] text-celadon">API</div>
        <div className="px-2 py-0.5 rounded bg-celadon/10 text-[9px] text-celadon">Auth</div>
      </div>
    </div>
  );
}

function CopilotMockup() {
  return (
    <div className="rounded-xl bg-dark-bg border border-card-border p-4 space-y-3">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2 h-2 rounded-full bg-celadon animate-pulse" />
        <span className="text-[10px] text-celadon font-mono">AI Copilot</span>
      </div>
      <div className="space-y-2 text-[10px] text-text-muted font-mono leading-relaxed">
        <p className="text-text-secondary">{`> Analyzing report draft...`}</p>
        <p>{`Title: IDOR in /api/users/{id}`}</p>
        <p>{`Impact: User data exposure`}</p>
        <p className="text-celadon">{`Suggested severity: Critical`}</p>
        <p className="text-celadon">{`Scope: ✓ In scope`}</p>
      </div>
    </div>
  );
}

function RiskMockup() {
  return (
    <div className="rounded-xl bg-dark-bg border border-card-border p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-text-muted font-mono">Risk Signal</span>
        <span className="text-lg font-bold text-celadon font-mono">71</span>
      </div>
      <div className="flex items-end gap-1 h-10">
        {[40, 55, 35, 70, 65, 80, 60, 75, 85, 71].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-celadon/20"
            style={{
              height: `${h}%`,
              backgroundColor: i === 9 ? "rgba(174,246,199,0.5)" : undefined,
            }}
          />
        ))}
      </div>
      <div className="flex justify-between text-[9px] text-text-muted">
        <span>Jan</span>
        <span>Trend: increasing</span>
        <span>Oct</span>
      </div>
    </div>
  );
}

function ScopeCheckMockup() {
  return (
    <div className="rounded-xl bg-dark-bg border border-card-border p-4 space-y-2.5">
      <span className="text-[10px] text-text-muted font-mono">Scope Validator</span>
      <div className="space-y-1.5">
        {[
          { url: "api.example.com/v1", ok: true },
          { url: "admin.example.com", ok: true },
          { url: "blog.example.com", ok: false },
        ].map((s) => (
          <div key={s.url} className="flex items-center gap-2 text-[10px] font-mono">
            <div className={`w-1.5 h-1.5 rounded-full ${s.ok ? "bg-celadon" : "bg-red-400"}`} />
            <span className="text-text-secondary">{s.url}</span>
            <span className={`ml-auto ${s.ok ? "text-celadon" : "text-red-400"}`}>
              {s.ok ? "In Scope" : "Out"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DeduplicationMockup() {
  return (
    <div className="rounded-xl bg-dark-bg border border-card-border p-4 space-y-2.5">
      <span className="text-[10px] text-text-muted font-mono">Deduplication</span>
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 text-[10px]">
          <span className="text-text-muted font-mono">Report #2847</span>
          <span className="text-yellow-400 font-mono ml-auto">Duplicate Found</span>
        </div>
        <div className="text-[9px] text-text-muted p-2 rounded bg-card-border/30 font-mono">
          Matches Report #2831 (similarity: 94%)
        </div>
        <div className="flex gap-2">
          <div className="px-2 py-0.5 rounded bg-celadon/10 text-[9px] text-celadon">Auto-merged</div>
        </div>
      </div>
    </div>
  );
}

const bentoCards = [
  {
    title: "Vulnerability Triage",
    subtitle: "Automated severity classification",
    description: "Every report is automatically validated, classified by severity, checked against scope, and deduplicated in seconds.",
    mockup: <TriageMockup />,
    span: "lg:col-span-1",
  },
  {
    title: "AI Report Copilot",
    subtitle: "Intelligent report assistance",
    description: "Transform rough notes into polished vulnerability reports. AI handles structure, impact analysis, and severity suggestions.",
    mockup: <CopilotMockup />,
    span: "lg:col-span-1",
  },
  {
    title: "Scope Validation",
    subtitle: "Automated scope checking",
    description: "Instantly validate targets against program scope before submission. No more out-of-scope rejections.",
    mockup: <ScopeCheckMockup />,
    span: "lg:col-span-1",
  },
  {
    title: "Deduplication Engine",
    subtitle: "Smart report matching",
    description: "AI identifies duplicate reports automatically, saving triagers hours and keeping hunters informed.",
    mockup: <DeduplicationMockup />,
    span: "lg:col-span-1",
  },
  {
    title: "Deep Risk Analysis",
    subtitle: "Continuous risk scoring",
    description: "AI-Risk-Signal Score for every asset. Track vulnerability trends and get predictive insights on emerging threats.",
    mockup: <RiskMockup />,
    span: "lg:col-span-1",
  },
];

export function AIPowered() {
  return (
    <section id="ai-powered" className="py-28 px-6 lg:px-8 relative overflow-hidden">
      <div className="section-divider absolute top-0 inset-x-0" />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-celadon/[0.02] rounded-full blur-[180px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal scale>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-card-border bg-card-bg/60 mb-6">
              <div className="w-1 h-1 rounded-full bg-celadon" />
              <span className="text-xs text-text-secondary tracking-wide uppercase">Intelligence Systems</span>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-[52px] font-semibold text-text-primary leading-tight mb-4">
              AI-Powered security{" "}
              <br className="hidden sm:block" />
              <span className="text-shimmer">workflow solutions</span>
            </h2>
            <p className="text-[15px] text-text-secondary max-w-xl mx-auto leading-relaxed">
              Vulnerability triage, report assistance, scope validation, and deep risk analysis — all automated.
            </p>
          </div>
        </ScrollReveal>

        {/* Bento grid: 2 on top, 3 on bottom */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 mb-5">
          {bentoCards.slice(0, 2).map((card, i) => (
            <ScrollReveal key={card.title} delay={i * 0.15} direction={i === 0 ? "left" : "right"}>
              <motion.div
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ duration: 0.4 }}
                className="relative bg-card-bg rounded-2xl p-7 border border-card-border card-hover overflow-hidden group"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-celadon/20 to-transparent" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <span className="text-[10px] text-text-muted font-mono tracking-widest uppercase mb-3 block">
                      {card.subtitle}
                    </span>
                    <h3 className="font-heading text-xl font-semibold text-text-primary mb-3">
                      {card.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                  <div>{card.mockup}</div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {bentoCards.slice(2).map((card, i) => (
            <ScrollReveal key={card.title} delay={(i + 2) * 0.15}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.4 }}
                className="relative bg-card-bg rounded-2xl p-6 border border-card-border card-hover overflow-hidden h-full group"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-celadon/20 to-transparent" />
                <span className="text-[10px] text-text-muted font-mono tracking-widest uppercase mb-3 block">
                  {card.subtitle}
                </span>
                <h3 className="text-base font-semibold text-text-primary mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-4">
                  {card.description}
                </p>
                {card.mockup}
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
