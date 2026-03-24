"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PageHero } from "@/components/ui/PageHero";
import {
  ArrowRight,
  Zap,
  CheckCircle2,
  Clock,
  Bot,
  AlertTriangle,
  Info,
  Shield,
  FileSearch,
  Gauge,
  Lock,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

/* ────────────────────────────────────────────
   Animated Counter Component
   ──────────────────────────────────────────── */

function AnimatedCounter({
  value,
  decimals = 0,
  suffix = "",
}: {
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) =>
    decimals > 0 ? v.toFixed(decimals) : Math.round(v).toString()
  );
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = latest + suffix;
      }
    });

    const controls = animate(count, value, {
      duration: 2,
      ease: "easeOut",
    });

    return () => {
      unsubscribe();
      controls.stop();
    };
  }, [count, rounded, value, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

/* ────────────────────────────────────────────
   Data
   ──────────────────────────────────────────── */

const topMetrics = [
  {
    label: "Active Agents",
    value: 24,
    suffix: "",
    decimals: 0,
    icon: Bot,
    trend: "+3",
    trendUp: true,
  },
  {
    label: "Tasks / Hour",
    value: 312,
    suffix: "",
    decimals: 0,
    icon: Zap,
    trend: "+18%",
    trendUp: true,
  },
  {
    label: "Success Rate",
    value: 99.7,
    suffix: "%",
    decimals: 1,
    icon: CheckCircle2,
    trend: "+0.2%",
    trendUp: true,
  },
  {
    label: "Avg Latency",
    value: 1.2,
    suffix: "s",
    decimals: 1,
    icon: Clock,
    trend: "-0.3s",
    trendUp: false,
  },
];

const chartData = [
  { day: "Mon", value: 72 },
  { day: "Tue", value: 85 },
  { day: "Wed", value: 68 },
  { day: "Thu", value: 91 },
  { day: "Fri", value: 88 },
  { day: "Sat", value: 45 },
  { day: "Sun", value: 78 },
];

const activityFeed = [
  {
    agent: "Finance Analyst",
    action: "Processed 47 invoices",
    time: "2m ago",
    status: "success",
  },
  {
    agent: "HR Coordinator",
    action: "Completed onboarding for 3 employees",
    time: "5m ago",
    status: "success",
  },
  {
    agent: "Support Agent",
    action: "Resolved 12 tickets, escalated 2",
    time: "8m ago",
    status: "warning",
  },
  {
    agent: "Legal Reviewer",
    action: "Flagged 1 contract clause for review",
    time: "14m ago",
    status: "success",
  },
  {
    agent: "Data Analyst",
    action: "Generated Q1 revenue dashboard",
    time: "22m ago",
    status: "success",
  },
  {
    agent: "Compliance Officer",
    action: "Completed SOX audit trail export",
    time: "31m ago",
    status: "success",
  },
];

const alerts = [
  {
    type: "warning" as const,
    title: "Support Agent queue depth high",
    message:
      "Ticket queue exceeded 50 items. Auto-scaling initiated — 2 additional agents deployed.",
    time: "3m ago",
  },
  {
    type: "info" as const,
    title: "Scheduled maintenance window",
    message:
      "System update planned for Sunday 02:00 UTC. Expected downtime: 0 minutes (rolling deploy).",
    time: "1h ago",
  },
];

const governance = [
  {
    icon: Lock,
    title: "Access Control",
    description:
      "Role-based access with SSO integration. Define who can build, deploy, and monitor agents per team.",
  },
  {
    icon: FileSearch,
    title: "Audit Logs",
    description:
      "Immutable audit trail for every agent action, configuration change, and data access event.",
  },
  {
    icon: Gauge,
    title: "Rate Limits",
    description:
      "Per-agent and per-team rate limiting. Prevent runaway costs and ensure fair resource allocation.",
  },
  {
    icon: Shield,
    title: "Data Policies",
    description:
      "Define data classification, retention, and masking policies enforced at the agent level.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function CommandPage() {
  const maxChart = Math.max(...chartData.map((d) => d.value));

  return (
    <div className="relative">
      {/* Hero */}
      <PageHero
        badge="Command"
        title="Monitor Everything."
        titleAccent="Control Everything."
        description="The real-time control center for your AI workforce. Full observability, governance, and operational intelligence — all in one dashboard."
      >
        <Button href="#dashboard" size="lg">
          See the Dashboard <ArrowRight className="w-4 h-4" />
        </Button>
        <Button href="/contact" variant="secondary" size="lg">
          Request Access
        </Button>
      </PageHero>

      {/* Dashboard Mockup */}
      <SectionWrapper id="dashboard">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-strong rounded-2xl border border-white/10 overflow-hidden"
          >
            {/* Dashboard Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-xs text-muted font-mono">
                  CogStorm Command Center
                </span>
              </div>
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex items-center gap-1.5"
                >
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="text-[10px] text-green-400">Live</span>
                </motion.div>
                <span className="text-[10px] text-muted px-2 py-1 rounded bg-white/5 border border-white/5">
                  Last updated: just now
                </span>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Top Metrics Row */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-2 lg:grid-cols-4 gap-4"
              >
                {topMetrics.map((metric) => (
                  <motion.div
                    key={metric.label}
                    variants={itemVariants}
                    className="glass rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <metric.icon className="w-4 h-4 text-muted" />
                      <div
                        className={`flex items-center gap-0.5 text-[10px] font-medium ${
                          metric.label === "Avg Latency"
                            ? "text-green-400"
                            : metric.trendUp
                              ? "text-green-400"
                              : "text-red-400"
                        }`}
                      >
                        {metric.label === "Avg Latency" ? (
                          <TrendingDown className="w-3 h-3" />
                        ) : metric.trendUp ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        {metric.trend}
                      </div>
                    </div>
                    <div className="font-[family-name:var(--font-syne)] text-2xl font-bold">
                      <AnimatedCounter
                        value={metric.value}
                        decimals={metric.decimals}
                        suffix={metric.suffix}
                      />
                    </div>
                    <div className="text-[10px] text-muted mt-0.5">
                      {metric.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Chart + Activity Feed Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Chart Area */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="lg:col-span-2 glass rounded-xl p-5"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h4 className="font-[family-name:var(--font-syne)] font-semibold text-sm">
                        Agent Performance
                      </h4>
                      <p className="text-[10px] text-muted mt-0.5">
                        Tasks completed per day — last 7 days
                      </p>
                    </div>
                    <div className="flex gap-2">
                      {["7D", "30D", "90D"].map((range) => (
                        <button
                          key={range}
                          className={`text-[10px] px-2 py-1 rounded ${
                            range === "7D"
                              ? "bg-accent/20 text-accent border border-accent/30"
                              : "text-muted bg-white/5 border border-white/5"
                          }`}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bar Chart */}
                  <div className="flex items-end gap-3 h-40">
                    {chartData.map((d, i) => (
                      <div
                        key={d.day}
                        className="flex-1 flex flex-col items-center gap-2"
                      >
                        <motion.div
                          initial={{ height: 0 }}
                          whileInView={{
                            height: `${(d.value / maxChart) * 100}%`,
                          }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.8,
                            delay: 0.4 + i * 0.1,
                            ease: "easeOut",
                          }}
                          className="w-full rounded-t-md bg-gradient-to-t from-accent/60 to-accent/20 relative group cursor-pointer"
                        >
                          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-muted opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {d.value} tasks
                          </div>
                        </motion.div>
                        <span className="text-[10px] text-muted">{d.day}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Activity Feed */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="glass rounded-xl p-5"
                >
                  <h4 className="font-[family-name:var(--font-syne)] font-semibold text-sm mb-4">
                    Agent Activity
                  </h4>
                  <div className="space-y-3">
                    {activityFeed.map((entry, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + i * 0.08 }}
                        className="flex items-start gap-3"
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                            entry.status === "success"
                              ? "bg-green-400"
                              : "bg-amber-400"
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-medium truncate">
                            {entry.agent}
                          </div>
                          <div className="text-[10px] text-muted truncate">
                            {entry.action}
                          </div>
                        </div>
                        <span className="text-[10px] text-muted whitespace-nowrap shrink-0">
                          {entry.time}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Alerts Panel */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="space-y-3"
              >
                <h4 className="font-[family-name:var(--font-syne)] font-semibold text-sm">
                  Active Alerts
                </h4>
                {alerts.map((alert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.15 }}
                    className={`glass rounded-xl p-4 flex items-start gap-3 border ${
                      alert.type === "warning"
                        ? "border-amber-500/20"
                        : "border-blue-500/20"
                    }`}
                  >
                    {alert.type === "warning" ? (
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    ) : (
                      <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium">
                          {alert.title}
                        </span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                            alert.type === "warning"
                              ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                              : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                          }`}
                        >
                          {alert.type}
                        </span>
                      </div>
                      <p className="text-[10px] text-muted mt-1">
                        {alert.message}
                      </p>
                    </div>
                    <span className="text-[10px] text-muted shrink-0">
                      {alert.time}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Governance Section */}
      <SectionWrapper>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              Enterprise <span className="gradient-text">Governance</span>
            </h2>
            <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
              Full control over your AI workforce with enterprise-grade
              governance, compliance, and security built into every layer.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {governance.map((item) => (
              <motion.div key={item.title} variants={itemVariants}>
                <GlassCard className="h-full">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-[family-name:var(--font-syne)] font-bold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12 sm:p-16 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-accent/5" />
            <div className="relative">
              <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold mb-4">
                Take command of your{" "}
                <span className="gradient-text">AI workforce</span>
              </h2>
              <p className="text-muted text-lg mb-8 max-w-xl mx-auto">
                Full observability, governance, and control — from a single
                dashboard. See every agent, every task, every decision.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button href="/contact" size="lg">
                  Request a Demo <ArrowRight className="w-4 h-4" />
                </Button>
                <Button href="/platform" variant="secondary" size="lg">
                  Explore Platform
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>
    </div>
  );
}
