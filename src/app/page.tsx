"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import {
  ArrowRight,
  Zap,
  Box,
  BarChart3,
  Users,
  Clock,
  CheckCircle,
  Play,
  ChevronRight,
  TrendingUp,
  Cpu,
  Bot,
  Scale,
} from "lucide-react";

/* ─────────────────────────────────────────────
   ANIMATION VARIANTS
   ───────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.12,
      ease: [0.25, 0.4, 0.25, 1],
    },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i: number = 0) => ({
    opacity: 1,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      delay: i * 0.15,
      ease: [0.25, 0.4, 0.25, 1],
    },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ─────────────────────────────────────────────
   HERO AGENT WORKFLOW CARD
   ───────────────────────────────────────────── */
function AgentCard({
  icon: Icon,
  label,
  task,
  progress,
  status,
  delay,
}: {
  icon: React.ElementType;
  label: string;
  task: string;
  progress: number;
  status: "processing" | "complete" | "analyzing";
  delay: number;
}) {
  const statusColors = {
    processing: "text-blue-400",
    complete: "text-emerald-400",
    analyzing: "text-amber-400",
  };
  const barColors = {
    processing: "bg-blue-500",
    complete: "bg-emerald-500",
    analyzing: "bg-amber-500",
  };
  const statusLabels = {
    processing: "Processing",
    complete: "Complete",
    analyzing: "Analyzing",
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -40, y: 20 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      className="glass-strong rounded-xl p-4 sm:p-5 border border-white/[0.06] relative overflow-hidden group"
    >
      {/* Shimmer sweep */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -skew-x-12"
        animate={{ x: ["-200%", "200%"] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatDelay: 2,
          delay: delay + 1,
        }}
      />

      <div className="relative z-10 flex items-start gap-3 sm:gap-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
          <Icon className="w-5 h-5 text-accent" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-semibold text-foreground">
              {label}
            </span>
            <span
              className={`text-xs font-medium ${statusColors[status]}`}
            >
              {status === "complete" && (
                <CheckCircle className="inline w-3 h-3 mr-1" />
              )}
              {statusLabels[status]}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mb-3 truncate">
            {task}
          </p>
          <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${barColors[status]}`}
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{
                duration: 2,
                delay: delay + 0.4,
                ease: "easeOut",
              }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   USE CASE DATA
   ───────────────────────────────────────────── */
const useCases = [
  {
    key: "finance",
    label: "Finance",
    icon: TrendingUp,
    title: "Autonomous Financial Operations",
    description:
      "Automate invoice processing, expense reports, financial reconciliation, and audit preparation. Process 10x more transactions with 99.9% accuracy.",
    bullets: [
      "Invoice processing and 3-way matching",
      "Automated expense categorization and approval",
      "Real-time financial reconciliation",
      "Audit-ready documentation generation",
    ],
  },
  {
    key: "hr",
    label: "HR",
    icon: Users,
    title: "Intelligent HR Automation",
    description:
      "Streamline onboarding, benefits administration, compliance tracking, and employee queries. Reduce HR processing time by 65%.",
    bullets: [
      "End-to-end onboarding orchestration",
      "Benefits enrollment and change management",
      "Compliance monitoring and reporting",
      "Employee query resolution via AI",
    ],
  },
  {
    key: "legal",
    label: "Legal",
    icon: Scale,
    title: "Accelerated Legal Intelligence",
    description:
      "Accelerate contract review, compliance monitoring, regulatory analysis, and document classification. Review contracts 8x faster.",
    bullets: [
      "Contract review and risk extraction",
      "Regulatory change monitoring",
      "Document classification and routing",
      "Compliance gap analysis",
    ],
  },
  {
    key: "operations",
    label: "Operations",
    icon: Cpu,
    title: "Optimized Operational Workflows",
    description:
      "Optimize procurement workflows, vendor management, supply chain analysis, and operational reporting. Cut procurement cycles by 50%.",
    bullets: [
      "Procurement workflow automation",
      "Vendor evaluation and management",
      "Supply chain anomaly detection",
      "Operational performance reporting",
    ],
  },
];

/* ─────────────────────────────────────────────
   MAIN PAGE
   ───────────────────────────────────────────── */
export default function HomePage() {
  const [activeTab, setActiveTab] = useState("finance");
  const activeCase = useCases.find((u) => u.key === activeTab)!;
  const ActiveIcon = activeCase.icon;

  return (
    <main className="bg-background text-foreground overflow-x-hidden">
      {/* ═══════════════════════════════════════
          SECTION 1 — HERO
          ═══════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-28 pb-20 overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-accent/[0.08] rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-purple-500/[0.05] rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge>Now in General Availability</Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="mt-8 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] font-[family-name:var(--font-syne)]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            AI Agents That
            <br />
            <span className="gradient-text">Actually Work</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Deploy autonomous AI workers that handle finance, HR, procurement,
            legal, and customer ops. Replace 30%+ of back-office knowledge work.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            <Button href="/contact" variant="primary" size="lg">
              Book a Demo
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              <Play className="mr-2 w-4 h-4 fill-current" />
              Watch Demo
            </Button>
          </motion.div>
        </div>

        {/* Animated Agent Workflow */}
        <div className="relative z-10 mt-16 sm:mt-20 w-full max-w-3xl mx-auto">
          <motion.div
            className="absolute -inset-4 bg-accent/[0.04] rounded-3xl blur-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.8 }}
          />
          <div className="relative space-y-3 sm:space-y-4">
            <AgentCard
              icon={TrendingUp}
              label="Finance Agent"
              task="Processing invoice #4,291 — Meridian Corp"
              progress={72}
              status="processing"
              delay={0.8}
            />
            <AgentCard
              icon={Users}
              label="HR Agent"
              task="Onboarding review complete — Sarah Chen"
              progress={100}
              status="complete"
              delay={1.1}
            />
            <AgentCard
              icon={Scale}
              label="Legal Agent"
              task="Contract analysis — Vendor MSA Q1-2026"
              progress={87}
              status="analyzing"
              delay={1.4}
            />
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-5 h-8 rounded-full border-2 border-white/10 flex items-start justify-center pt-1.5">
            <div className="w-1 h-1.5 bg-white/30 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 2 — LOGO BAR
          ═══════════════════════════════════════ */}
      <SectionWrapper
        id="logos"
        className="py-16 sm:py-20 border-y border-white/[0.04]"
      >
        <motion.p
          className="text-center text-sm uppercase tracking-[0.2em] text-muted-foreground mb-12"
          variants={fadeIn as any}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          Trusted by 200+ enterprises worldwide
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-x-10 sm:gap-x-16 gap-y-6"
          variants={stagger as any}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {[
            {
              name: "Meridian",
              weight: "font-bold",
              tracking: "tracking-widest",
              size: "text-lg",
            },
            {
              name: "Axiom",
              weight: "font-light",
              tracking: "tracking-[0.3em]",
              size: "text-xl",
            },
            {
              name: "Vertex AI",
              weight: "font-semibold",
              tracking: "tracking-tight",
              size: "text-lg",
            },
            {
              name: "Pulse",
              weight: "font-black",
              tracking: "tracking-wide",
              size: "text-xl",
            },
            {
              name: "Helix Corp",
              weight: "font-medium",
              tracking: "tracking-widest",
              size: "text-base",
            },
            {
              name: "Datastream",
              weight: "font-extralight",
              tracking: "tracking-[0.2em]",
              size: "text-xl",
            },
          ].map((logo, i) => (
            <motion.span
              key={logo.name}
              custom={i}
              variants={fadeIn as any}
              className={`${logo.size} ${logo.weight} ${logo.tracking} text-muted-foreground/40 uppercase select-none hover:text-muted-foreground/60 transition-colors duration-300`}
            >
              {logo.name}
            </motion.span>
          ))}
        </motion.div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════
          SECTION 3 — PRODUCT PILLARS
          ═══════════════════════════════════════ */}
      <SectionWrapper id="platform" className="py-24 sm:py-32">
        <motion.div
          className="text-center mb-16"
          variants={fadeUp as any}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">
            Platform
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-syne)] tracking-tight">
            Three pillars.{" "}
            <span className="gradient-text">One platform.</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-lg">
            Everything you need to deploy, manage, and scale AI agents across
            your enterprise.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {[
            {
              icon: Bot,
              title: "CogStorm Agents",
              description:
                "Pre-built AI workers for specific enterprise roles. Ship in days, not months. Each agent is fine-tuned for domain-specific tasks with built-in compliance guardrails.",
              href: "/platform/agents",
            },
            {
              icon: Box,
              title: "CogStorm Studio",
              description:
                "Visual workflow builder. Drag-and-drop agent design with zero code. Connect data sources, define logic, and deploy complex multi-agent workflows visually.",
              href: "/platform/studio",
            },
            {
              icon: BarChart3,
              title: "CogStorm Command",
              description:
                "Real-time monitoring, governance, and performance analytics. Full visibility into every agent action with enterprise-grade audit trails.",
              href: "/platform/command",
            },
          ].map((pillar, i) => {
            const PillarIcon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                custom={i}
                variants={scaleIn as any}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                <GlassCard
                  hover
                  className="h-full p-6 sm:p-8 flex flex-col group"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                    <PillarIcon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold font-[family-name:var(--font-syne)] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed flex-1 text-sm sm:text-base">
                    {pillar.description}
                  </p>
                  <a
                    href={pillar.href}
                    className="mt-6 inline-flex items-center text-sm font-medium text-accent hover:text-accent/80 transition-colors group/link"
                  >
                    Learn more
                    <ChevronRight className="ml-1 w-4 h-4 group-hover/link:translate-x-0.5 transition-transform" />
                  </a>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════
          SECTION 4 — ANIMATED DASHBOARD DEMO
          ═══════════════════════════════════════ */}
      <SectionWrapper id="dashboard" className="py-24 sm:py-32">
        <motion.div
          className="text-center mb-16"
          variants={fadeUp as any}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">
            Live Dashboard
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-syne)] tracking-tight">
            Full visibility.{" "}
            <span className="gradient-text">Total control.</span>
          </h2>
        </motion.div>

        <motion.div
          className="glass-strong rounded-2xl border border-white/[0.06] overflow-hidden max-w-6xl mx-auto"
          variants={scaleIn as any}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-white/[0.06] bg-white/[0.01]">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <span className="text-sm font-semibold font-[family-name:var(--font-syne)] ml-2">
                CogStorm Command
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-muted-foreground">
                  All systems operational
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-muted-foreground">
                  24 agents online
                </span>
              </div>
            </div>
          </div>

          {/* Dashboard Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px]">
            {/* LEFT — Activity Feed */}
            <motion.div
              className="lg:col-span-4 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-white/[0.06]"
              variants={stagger as any}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                Agent Activity
              </h4>
              <div className="space-y-4">
                {[
                  {
                    agent: "Finance-01",
                    action: "completed invoice batch",
                    time: "2m ago",
                    color: "bg-blue-400",
                  },
                  {
                    agent: "HR-03",
                    action: "flagged anomaly in payroll",
                    time: "5m ago",
                    color: "bg-amber-400",
                  },
                  {
                    agent: "Legal-02",
                    action: "finished contract review",
                    time: "8m ago",
                    color: "bg-emerald-400",
                  },
                  {
                    agent: "Ops-07",
                    action: "updated vendor scores",
                    time: "12m ago",
                    color: "bg-purple-400",
                  },
                  {
                    agent: "Finance-04",
                    action: "reconciled Q1 ledger",
                    time: "15m ago",
                    color: "bg-blue-400",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    variants={fadeIn as any}
                    className="flex items-start gap-3"
                  >
                    <div
                      className={`w-2 h-2 mt-1.5 rounded-full ${item.color} flex-shrink-0`}
                    />
                    <div className="min-w-0">
                      <p className="text-sm text-foreground">
                        <span className="font-medium">{item.agent}</span>{" "}
                        <span className="text-muted-foreground">
                          {item.action}
                        </span>
                      </p>
                      <span className="text-xs text-muted-foreground/60">
                        {item.time}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CENTER — Bar Chart */}
            <motion.div
              className="lg:col-span-5 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-white/[0.06] flex flex-col"
              variants={fadeUp as any}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-xs uppercase tracking-widest text-muted-foreground">
                  Tasks Completed
                </h4>
                <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> +24% this week
                </span>
              </div>
              <div className="flex-1 flex items-end gap-3 sm:gap-4 pb-2">
                {[
                  { day: "Mon", h: 45 },
                  { day: "Tue", h: 62 },
                  { day: "Wed", h: 78 },
                  { day: "Thu", h: 55 },
                  { day: "Fri", h: 90 },
                ].map((bar, i) => (
                  <div
                    key={bar.day}
                    className="flex-1 flex flex-col items-center gap-2"
                  >
                    <motion.div
                      className="w-full rounded-t-md bg-gradient-to-t from-accent/60 to-accent relative overflow-hidden"
                      initial={{ height: 0 }}
                      whileInView={{ height: `${bar.h}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.8,
                        delay: 0.3 + i * 0.1,
                        ease: "easeOut",
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/[0.08]" />
                    </motion.div>
                    <span className="text-[11px] text-muted-foreground/60">
                      {bar.day}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT — Stats Panel */}
            <motion.div
              className="lg:col-span-3 p-5 sm:p-6"
              variants={stagger as any}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                Overview
              </h4>
              <div className="space-y-5">
                {[
                  { label: "Active Agents", value: "24", icon: Bot },
                  { label: "Tasks Today", value: "1,847", icon: Zap },
                  {
                    label: "Success Rate",
                    value: "99.7%",
                    icon: CheckCircle,
                  },
                  { label: "Avg Response", value: "1.2s", icon: Clock },
                ].map((stat, i) => {
                  const StatIcon = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      custom={i}
                      variants={fadeIn as any}
                      className="flex items-center gap-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center flex-shrink-0">
                        <StatIcon className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-lg font-bold text-foreground leading-tight">
                          {stat.value}
                        </p>
                        <p className="text-[11px] text-muted-foreground/60">
                          {stat.label}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════
          SECTION 5 — METRICS
          ═══════════════════════════════════════ */}
      <SectionWrapper
        id="metrics"
        className="py-24 sm:py-32 border-y border-white/[0.04]"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {[
            { value: "2.4M+", label: "Tasks completed" },
            { value: "340+", label: "Enterprises" },
            { value: "40%", label: "Average cost reduction" },
            { value: "99.7%", label: "Accuracy rate" },
          ].map((metric, i) => (
            <motion.div
              key={metric.label}
              custom={i}
              variants={fadeUp as any}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="text-center"
            >
              <p className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text font-[family-name:var(--font-syne)] tracking-tight">
                {metric.value}
              </p>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* ═══════════════════════════════════════
          SECTION 6 — USE CASES TABS
          ═══════════════════════════════════════ */}
      <SectionWrapper id="use-cases" className="py-24 sm:py-32">
        <motion.div
          className="text-center mb-16"
          variants={fadeUp as any}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">
            Use Cases
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-syne)] tracking-tight">
            Built for every{" "}
            <span className="gradient-text">department.</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-lg">
            Purpose-built agents that understand the nuances of each business
            function.
          </p>
        </motion.div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {useCases.map((uc) => (
            <button
              key={uc.key}
              onClick={() => setActiveTab(uc.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === uc.key
                  ? "bg-accent text-white shadow-lg shadow-accent/25"
                  : "glass text-muted-foreground hover:text-foreground hover:bg-white/[0.06]"
              }`}
            >
              {uc.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{
              duration: 0.35,
              ease: [0.25, 0.4, 0.25, 1],
            }}
          >
            <GlassCard className="max-w-4xl mx-auto p-8 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
                {/* Text content */}
                <div className="lg:col-span-3">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                      <ActiveIcon className="w-5 h-5 text-accent" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold font-[family-name:var(--font-syne)]">
                      {activeCase.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {activeCase.description}
                  </p>
                  <ul className="space-y-3">
                    {activeCase.bullets.map((bullet, i) => (
                      <motion.li
                        key={bullet}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-start gap-3 text-sm"
                      >
                        <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                        <span className="text-foreground/90">{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Visual representation */}
                <div className="lg:col-span-2 flex items-center justify-center">
                  <div className="relative w-40 h-40 sm:w-48 sm:h-48">
                    {/* Animated rings */}
                    <motion.div
                      className="absolute inset-0 rounded-full border border-accent/10"
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.1, 0.3],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    <motion.div
                      className="absolute inset-4 rounded-full border border-accent/15"
                      animate={{
                        scale: [1, 1.08, 1],
                        opacity: [0.4, 0.15, 0.4],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: 0.5,
                      }}
                    />
                    <motion.div
                      className="absolute inset-8 rounded-full border border-accent/20"
                      animate={{
                        scale: [1, 1.05, 1],
                        opacity: [0.5, 0.2, 0.5],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: 1,
                      }}
                    />
                    <div className="absolute inset-12 rounded-full bg-accent/[0.06] border border-accent/20 flex items-center justify-center">
                      <ActiveIcon className="w-10 h-10 sm:w-12 sm:h-12 text-accent/60" />
                    </div>

                    {/* Floating particles */}
                    {[0, 1, 2, 3].map((j) => (
                      <motion.div
                        key={j}
                        className="absolute w-1.5 h-1.5 rounded-full bg-accent/40"
                        style={{
                          top: `${20 + j * 20}%`,
                          left: j % 2 === 0 ? "0%" : "85%",
                        }}
                        animate={{
                          y: [0, -8, 0],
                          opacity: [0.4, 0.8, 0.4],
                        }}
                        transition={{
                          duration: 2 + j * 0.3,
                          repeat: Infinity,
                          delay: j * 0.4,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </AnimatePresence>
      </SectionWrapper>

      {/* ═══════════════════════════════════════
          SECTION 7 — CTA
          ═══════════════════════════════════════ */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
        {/* Background glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-accent/[0.1] rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-purple-500/[0.06] rounded-full blur-[100px] pointer-events-none" />

        <motion.div
          className="relative z-10 max-w-3xl mx-auto text-center"
          variants={fadeUp as any}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-syne)] tracking-tight">
            Ready to transform your
            <br />
            <span className="gradient-text">back-office?</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Join 340+ enterprises already using CogStorm to automate knowledge
            work.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/contact" variant="primary" size="lg">
              Book a Demo
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Start Free Trial
            </Button>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
