"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PageHero } from "@/components/ui/PageHero";
import {
  ArrowRight,
  Quote,
  Building2,
  FileText,
  TrendingUp,
  Shield,
  Clock,
  Users,
  CheckCircle,
  BarChart3,
  Zap,
  Target,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const stats = [
  { value: "200+", label: "Enterprises" },
  { value: "40%", label: "Avg Cost Reduction" },
  { value: "2.4M", label: "Tasks Completed" },
  { value: "99.7%", label: "Accuracy" },
];

const logos = [
  "Deloitte",
  "TechCorp",
  "EuroBank",
  "Meridian",
  "Axiom",
  "Vertex",
  "Pulse",
  "Helix",
];

interface CaseStudy {
  company: string;
  industry: string;
  icon: React.ReactNode;
  quote: string;
  attribution: string;
  role: string;
  challenge: string;
  solution: string;
  timeline: string;
  results: { label: string; value: string; description: string }[];
  beforeAfter?: { label: string; before: number; after: number }[];
}

const caseStudies: CaseStudy[] = [
  {
    company: "Deloitte",
    industry: "Professional Services",
    icon: <Building2 className="w-6 h-6" />,
    quote:
      "CogStorm reduced our back-office processing costs by 40% in the first quarter. The ROI was immediate.",
    attribution: "Sarah Chen",
    role: "VP of Operations",
    challenge:
      "Manual processing of 50,000+ documents monthly across finance and HR departments created bottlenecks, errors, and spiraling costs.",
    solution:
      "Deployed 12 CogStorm agents across finance and HR to automate document intake, classification, and processing workflows.",
    timeline: "Deployed in 2 weeks, ROI in 30 days",
    results: [
      { label: "Cost Reduction", value: "40%", description: "Savings in Q1" },
      {
        label: "Throughput",
        value: "3.2x",
        description: "Processing increase",
      },
      { label: "Accuracy", value: "99.8%", description: "Document accuracy" },
    ],
    beforeAfter: [
      { label: "Processing Time", before: 100, after: 31 },
      { label: "Monthly Costs", before: 100, after: 60 },
      { label: "Error Rate", before: 100, after: 8 },
      { label: "Throughput", before: 31, after: 100 },
    ],
  },
  {
    company: "TechCorp",
    industry: "Technology",
    icon: <FileText className="w-6 h-6" />,
    quote:
      "We automated 2,400 monthly invoices in just 3 weeks. Our finance team now focuses on strategy.",
    attribution: "Marcus Rivera",
    role: "CFO",
    challenge:
      "Finance team spent 60% of their time on manual invoice processing, leaving little bandwidth for strategic financial planning.",
    solution:
      "CogStorm Finance Analyst agents with custom workflows automated the entire invoice lifecycle from receipt to reconciliation.",
    timeline: "Live in 3 weeks, full automation in 45 days",
    results: [
      {
        label: "Invoices Automated",
        value: "2,400",
        description: "Per month",
      },
      { label: "Time Savings", value: "85%", description: "Team efficiency" },
      {
        label: "Annual Savings",
        value: "$2.1M",
        description: "Cost reduction",
      },
    ],
  },
  {
    company: "EuroBank",
    industry: "Financial Services",
    icon: <Shield className="w-6 h-6" />,
    quote:
      "Our compliance team now processes 10x more regulatory documents without adding headcount.",
    attribution: "Dr. Elena Kowalski",
    role: "Chief Compliance Officer",
    challenge:
      "Growing regulatory requirements across EU jurisdictions were overwhelming the compliance team, risking missed deadlines and penalties.",
    solution:
      "CogStorm Legal Reviewer + Compliance Officer agents automated document analysis, flagging, and regulatory mapping across all jurisdictions.",
    timeline: "Phased rollout over 4 weeks, full coverage in 60 days",
    results: [
      {
        label: "Document Throughput",
        value: "10x",
        description: "Processing volume",
      },
      {
        label: "Compliance Accuracy",
        value: "99.9%",
        description: "Regulatory precision",
      },
      { label: "Faster Audits", value: "70%", description: "Time reduction" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Animated metric bar                                                */
/* ------------------------------------------------------------------ */

function MetricBar({
  label,
  before,
  after,
  index,
}: {
  label: string;
  before: number;
  after: number;
  index: number;
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm text-muted">{label}</p>
      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted w-12 shrink-0">Before</span>
          <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${before}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 + index * 0.1 }}
              className="h-full rounded-full bg-white/20"
            />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-accent-light w-12 shrink-0">After</span>
          <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${after}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3 + index * 0.1 }}
              className="h-full rounded-full bg-gradient-to-r from-accent to-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Pipeline step (TechCorp visual)                                    */
/* ------------------------------------------------------------------ */

const pipelineSteps = [
  { icon: <FileText className="w-5 h-5" />, label: "Invoice Received" },
  { icon: <Zap className="w-5 h-5" />, label: "AI Extraction" },
  { icon: <CheckCircle className="w-5 h-5" />, label: "Validation" },
  { icon: <Target className="w-5 h-5" />, label: "Reconciliation" },
  { icon: <BarChart3 className="w-5 h-5" />, label: "Reporting" },
];

/* ------------------------------------------------------------------ */
/*  Compliance dashboard metrics (EuroBank visual)                     */
/* ------------------------------------------------------------------ */

const complianceMetrics = [
  { label: "Documents Reviewed", value: "12,480", trend: "+920%" },
  { label: "Regulatory Alerts", value: "47", trend: "-83%" },
  { label: "Audit Readiness", value: "99.9%", trend: "+34%" },
  { label: "Response Time", value: "< 2 hrs", trend: "-70%" },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function CustomersPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0F] text-white">
      {/* Hero */}
      <PageHero
        badge="Customers"
        title="Trusted by"
        titleAccent="Industry Leaders"
        description="See how 340+ enterprises transformed their back-office with CogStorm"
      />

      {/* Stats bar */}
      <SectionWrapper className="!py-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-syne)] gradient-text">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ============================================================ */}
      {/*  Case Study 1 — Deloitte                                      */}
      {/* ============================================================ */}
      <SectionWrapper id="deloitte">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="p-2.5 rounded-xl bg-accent/10 text-accent-light">
              {caseStudies[0].icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold font-[family-name:var(--font-syne)]">
                {caseStudies[0].company}
              </h2>
              <p className="text-sm text-muted">{caseStudies[0].industry}</p>
            </div>
          </motion.div>

          {/* Quote */}
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative pl-8 border-l-2 border-accent/40 mb-12"
          >
            <Quote className="absolute -left-3 -top-1 w-6 h-6 text-accent/40" />
            <p className="text-xl sm:text-2xl lg:text-3xl font-light italic text-white/90 leading-relaxed">
              &ldquo;{caseStudies[0].quote}&rdquo;
            </p>
            <footer className="mt-4 text-sm text-muted">
              <span className="text-white font-medium">
                {caseStudies[0].attribution}
              </span>{" "}
              &mdash; {caseStudies[0].role}
            </footer>
          </motion.blockquote>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left — challenge / solution / timeline */}
            <div className="space-y-6">
              <GlassCard hover={false} className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest text-accent-light font-semibold">
                  Challenge
                </h3>
                <p className="text-muted leading-relaxed">
                  {caseStudies[0].challenge}
                </p>
              </GlassCard>
              <GlassCard hover={false} className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest text-accent-light font-semibold">
                  Solution
                </h3>
                <p className="text-muted leading-relaxed">
                  {caseStudies[0].solution}
                </p>
              </GlassCard>
              <div className="flex items-center gap-2 text-sm text-muted">
                <Clock className="w-4 h-4 text-accent-light" />
                {caseStudies[0].timeline}
              </div>
            </div>

            {/* Right — results + before/after bars */}
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                {caseStudies[0].results.map((r, i) => (
                  <motion.div
                    key={r.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="glass rounded-xl p-4 text-center"
                  >
                    <p className="text-2xl font-bold gradient-text">{r.value}</p>
                    <p className="text-xs text-muted mt-1">{r.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Before / After animated bars */}
              <GlassCard hover={false} className="space-y-5">
                <h3 className="text-xs uppercase tracking-widest text-accent-light font-semibold">
                  Before &amp; After
                </h3>
                {caseStudies[0].beforeAfter?.map((item, idx) => (
                  <MetricBar
                    key={item.label}
                    label={item.label}
                    before={item.before}
                    after={item.after}
                    index={idx}
                  />
                ))}
              </GlassCard>
            </div>
          </div>

          <div className="mt-8">
            <Button href="#" variant="ghost" size="sm">
              Read full story <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </SectionWrapper>

      {/* ============================================================ */}
      {/*  Case Study 2 — TechCorp                                      */}
      {/* ============================================================ */}
      <SectionWrapper id="techcorp" className="border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="p-2.5 rounded-xl bg-accent/10 text-accent-light">
              {caseStudies[1].icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold font-[family-name:var(--font-syne)]">
                {caseStudies[1].company}
              </h2>
              <p className="text-sm text-muted">{caseStudies[1].industry}</p>
            </div>
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative pl-8 border-l-2 border-accent/40 mb-12"
          >
            <Quote className="absolute -left-3 -top-1 w-6 h-6 text-accent/40" />
            <p className="text-xl sm:text-2xl lg:text-3xl font-light italic text-white/90 leading-relaxed">
              &ldquo;{caseStudies[1].quote}&rdquo;
            </p>
            <footer className="mt-4 text-sm text-muted">
              <span className="text-white font-medium">
                {caseStudies[1].attribution}
              </span>{" "}
              &mdash; {caseStudies[1].role}
            </footer>
          </motion.blockquote>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <GlassCard hover={false} className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest text-accent-light font-semibold">
                  Challenge
                </h3>
                <p className="text-muted leading-relaxed">
                  {caseStudies[1].challenge}
                </p>
              </GlassCard>
              <GlassCard hover={false} className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest text-accent-light font-semibold">
                  Solution
                </h3>
                <p className="text-muted leading-relaxed">
                  {caseStudies[1].solution}
                </p>
              </GlassCard>
              <div className="flex items-center gap-2 text-sm text-muted">
                <Clock className="w-4 h-4 text-accent-light" />
                {caseStudies[1].timeline}
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                {caseStudies[1].results.map((r, i) => (
                  <motion.div
                    key={r.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="glass rounded-xl p-4 text-center"
                  >
                    <p className="text-2xl font-bold gradient-text">{r.value}</p>
                    <p className="text-xs text-muted mt-1">{r.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Invoice pipeline visualization */}
              <GlassCard hover={false} className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest text-accent-light font-semibold">
                  Invoice Processing Pipeline
                </h3>
                <div className="flex flex-col gap-3">
                  {pipelineSteps.map((step, idx) => (
                    <motion.div
                      key={step.label}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + idx * 0.12 }}
                      className="flex items-center gap-3"
                    >
                      <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-accent/10 text-accent-light shrink-0">
                        {step.icon}
                      </div>
                      <div className="flex-1 h-px bg-gradient-to-r from-accent/40 to-transparent" />
                      <span className="text-sm text-muted whitespace-nowrap">
                        {step.label}
                      </span>
                      {idx < pipelineSteps.length - 1 && (
                        <ArrowRight className="w-3 h-3 text-accent/30 hidden" />
                      )}
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>

          <div className="mt-8">
            <Button href="#" variant="ghost" size="sm">
              Read full story <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </SectionWrapper>

      {/* ============================================================ */}
      {/*  Case Study 3 — EuroBank                                      */}
      {/* ============================================================ */}
      <SectionWrapper id="eurobank" className="border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="p-2.5 rounded-xl bg-accent/10 text-accent-light">
              {caseStudies[2].icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold font-[family-name:var(--font-syne)]">
                {caseStudies[2].company}
              </h2>
              <p className="text-sm text-muted">{caseStudies[2].industry}</p>
            </div>
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative pl-8 border-l-2 border-accent/40 mb-12"
          >
            <Quote className="absolute -left-3 -top-1 w-6 h-6 text-accent/40" />
            <p className="text-xl sm:text-2xl lg:text-3xl font-light italic text-white/90 leading-relaxed">
              &ldquo;{caseStudies[2].quote}&rdquo;
            </p>
            <footer className="mt-4 text-sm text-muted">
              <span className="text-white font-medium">
                {caseStudies[2].attribution}
              </span>{" "}
              &mdash; {caseStudies[2].role}
            </footer>
          </motion.blockquote>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <GlassCard hover={false} className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest text-accent-light font-semibold">
                  Challenge
                </h3>
                <p className="text-muted leading-relaxed">
                  {caseStudies[2].challenge}
                </p>
              </GlassCard>
              <GlassCard hover={false} className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest text-accent-light font-semibold">
                  Solution
                </h3>
                <p className="text-muted leading-relaxed">
                  {caseStudies[2].solution}
                </p>
              </GlassCard>
              <div className="flex items-center gap-2 text-sm text-muted">
                <Clock className="w-4 h-4 text-accent-light" />
                {caseStudies[2].timeline}
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                {caseStudies[2].results.map((r, i) => (
                  <motion.div
                    key={r.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="glass rounded-xl p-4 text-center"
                  >
                    <p className="text-2xl font-bold gradient-text">{r.value}</p>
                    <p className="text-xs text-muted mt-1">{r.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Compliance dashboard visualization */}
              <GlassCard hover={false} className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest text-accent-light font-semibold">
                  Compliance Dashboard
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {complianceMetrics.map((metric, idx) => (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-3"
                    >
                      <p className="text-xs text-muted">{metric.label}</p>
                      <p className="text-lg font-bold text-white mt-0.5">
                        {metric.value}
                      </p>
                      <p className="text-xs text-green-400 mt-0.5">
                        {metric.trend}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>

          <div className="mt-8">
            <Button href="#" variant="ghost" size="sm">
              Read full story <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </SectionWrapper>

      {/* ============================================================ */}
      {/*  Logo wall                                                    */}
      {/* ============================================================ */}
      <SectionWrapper className="border-t border-white/5">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-widest text-muted mb-10"
          >
            Trusted by industry leaders worldwide
          </motion.p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {logos.map((name, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="glass rounded-xl py-6 px-4 flex items-center justify-center"
              >
                <span className="text-lg font-semibold font-[family-name:var(--font-syne)] text-white/50">
                  {name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper className="border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-syne)]">
            Ready to join them?
          </h2>
          <p className="mt-4 text-muted text-lg">
            See how CogStorm can transform your operations in weeks, not months.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/pricing" variant="primary" size="lg">
              View Pricing <ArrowRight className="w-4 h-4" />
            </Button>
            <Button href="#" variant="secondary" size="lg">
              Talk to Sales
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
