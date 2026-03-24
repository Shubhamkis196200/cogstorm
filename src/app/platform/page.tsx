"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PageHero } from "@/components/ui/PageHero";
import {
  Bot,
  Workflow,
  Monitor,
  ArrowRight,
  Layers,
  Zap,
  Shield,
  Globe,
  ArrowDown,
} from "lucide-react";

const products = [
  {
    icon: Bot,
    title: "Agents",
    description:
      "Pre-built AI workers for finance, HR, procurement, legal, and support. Deploy in minutes, not months.",
    href: "/platform/agents",
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: Workflow,
    title: "Studio",
    description:
      "Visual no-code builder to create custom agent workflows. Drag, connect, deploy — zero engineering required.",
    href: "/platform/studio",
    color: "from-violet-500 to-purple-400",
  },
  {
    icon: Monitor,
    title: "Command",
    description:
      "Real-time monitoring, governance, and control center for your entire AI workforce. Full observability.",
    href: "/platform/command",
    color: "from-emerald-500 to-green-400",
  },
];

const integrations = [
  "SAP",
  "Salesforce",
  "Oracle",
  "Workday",
  "ServiceNow",
  "Jira",
  "Slack",
  "Teams",
];

const platformCapabilities = [
  {
    icon: Layers,
    title: "Unified Architecture",
    description: "Single platform, every agent, one control plane.",
  },
  {
    icon: Zap,
    title: "Sub-Second Latency",
    description: "Edge-optimized inference with p95 under 200ms.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 Type II, HIPAA, GDPR — compliant by default.",
  },
  {
    icon: Globe,
    title: "Global Scale",
    description: "Multi-region deployment across 24 availability zones.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function PlatformPage() {
  return (
    <div className="relative">
      {/* Hero */}
      <PageHero
        badge="Platform"
        title="One Platform."
        titleAccent="Every Agent."
        description="The unified operating system for your AI workforce. Build, deploy, monitor, and govern autonomous agents from a single pane of glass — no infrastructure headaches, no vendor sprawl."
      >
        <Button href="/platform/agents" size="lg">
          Explore Agents <ArrowRight className="w-4 h-4" />
        </Button>
        <Button href="/platform/studio" variant="secondary" size="lg">
          Open Studio
        </Button>
      </PageHero>

      {/* Product Cards */}
      <SectionWrapper>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants as any}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {products.map((product) => (
              <motion.div key={product.title} variants={itemVariants as any}>
                <GlassCard className="h-full flex flex-col">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center mb-5`}
                  >
                    <product.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold mb-3">
                    {product.title}
                  </h3>
                  <p className="text-muted leading-relaxed mb-6 flex-1">
                    {product.description}
                  </p>
                  <Button href={product.href} variant="ghost" size="sm">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Button>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Platform Capabilities */}
      <SectionWrapper className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              Built for <span className="gradient-text">enterprise scale</span>
            </h2>
            <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
              Every layer of CogStorm is engineered for reliability, security,
              and performance at scale.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants as any}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {platformCapabilities.map((cap) => (
              <motion.div key={cap.title} variants={itemVariants as any}>
                <GlassCard className="text-center h-full">
                  <cap.icon className="w-8 h-8 text-accent mx-auto mb-4" />
                  <h4 className="font-[family-name:var(--font-syne)] font-semibold mb-2">
                    {cap.title}
                  </h4>
                  <p className="text-sm text-muted">{cap.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Architecture Diagram */}
      <SectionWrapper id="architecture">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              Platform <span className="gradient-text">Architecture</span>
            </h2>
            <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
              A three-layer architecture that connects your applications to your
              enterprise systems through intelligent AI agents.
            </p>
          </motion.div>

          <div className="relative space-y-0">
            {/* Top Layer: Your Applications */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-strong rounded-2xl border border-blue-500/20 p-6"
            >
              <div className="text-center mb-4">
                <span className="text-xs font-medium text-blue-400 uppercase tracking-widest">
                  Application Layer
                </span>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                {["Web Apps", "Mobile", "APIs", "Chatbots", "Dashboards"].map(
                  (app) => (
                    <div
                      key={app}
                      className="px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-sm text-blue-300"
                    >
                      {app}
                    </div>
                  )
                )}
              </div>
            </motion.div>

            {/* Connector Line */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex justify-center"
            >
              <div className="w-px h-12 bg-gradient-to-b from-blue-500/40 to-accent/40 relative">
                <ArrowDown className="w-4 h-4 text-accent/60 absolute -bottom-2 left-1/2 -translate-x-1/2" />
              </div>
            </motion.div>

            {/* Middle Layer: CogStorm Platform */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="glass-strong rounded-2xl border border-accent/30 p-8 relative glow"
            >
              <div className="text-center mb-6">
                <span className="text-xs font-medium text-accent uppercase tracking-widest">
                  CogStorm Platform
                </span>
                <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold mt-1">
                  Intelligent Orchestration Layer
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    name: "Studio",
                    desc: "Build & Configure",
                    color: "violet",
                  },
                  { name: "Agents", desc: "Execute & Process", color: "blue" },
                  {
                    name: "Command",
                    desc: "Monitor & Govern",
                    color: "emerald",
                  },
                ].map((module) => (
                  <div
                    key={module.name}
                    className={`rounded-xl border border-${module.color}-500/20 bg-${module.color}-500/5 p-5 text-center`}
                    style={{
                      borderColor: `color-mix(in srgb, var(--color-${module.color === "blue" ? "blue" : module.color === "violet" ? "violet" : "emerald"}-500) 20%, transparent)`,
                      backgroundColor: `color-mix(in srgb, var(--color-${module.color === "blue" ? "blue" : module.color === "violet" ? "violet" : "emerald"}-500) 5%, transparent)`,
                    }}
                  >
                    <div className="font-[family-name:var(--font-syne)] font-bold text-lg">
                      {module.name}
                    </div>
                    <div className="text-xs text-muted mt-1">{module.desc}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Connector Line */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="flex justify-center"
            >
              <div className="w-px h-12 bg-gradient-to-b from-accent/40 to-emerald-500/40 relative">
                <ArrowDown className="w-4 h-4 text-emerald-500/60 absolute -bottom-2 left-1/2 -translate-x-1/2" />
              </div>
            </motion.div>

            {/* Bottom Layer: Enterprise Systems */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass-strong rounded-2xl border border-emerald-500/20 p-6"
            >
              <div className="text-center mb-4">
                <span className="text-xs font-medium text-emerald-400 uppercase tracking-widest">
                  Enterprise Systems
                </span>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                {["SAP", "Salesforce", "Oracle", "Workday", "ServiceNow"].map(
                  (system) => (
                    <div
                      key={system}
                      className="px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-300"
                    >
                      {system}
                    </div>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      {/* Integration Partners */}
      <SectionWrapper>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              Integrates with{" "}
              <span className="gradient-text">everything</span>
            </h2>
            <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
              200+ pre-built connectors to your existing enterprise stack. No
              rip-and-replace required.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants as any}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            {integrations.map((integration) => (
              <motion.div
                key={integration}
                variants={itemVariants as any}
                className="glass px-6 py-4 rounded-xl text-center min-w-[120px]"
              >
                <span className="font-[family-name:var(--font-syne)] font-semibold text-lg">
                  {integration}
                </span>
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
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-violet-500/5" />
            <div className="relative">
              <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold mb-4">
                Ready to deploy your{" "}
                <span className="gradient-text">AI workforce</span>?
              </h2>
              <p className="text-muted text-lg mb-8 max-w-xl mx-auto">
                Join 200+ enterprises already running autonomous agents on
                CogStorm. Start with a free pilot.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button href="/contact" size="lg">
                  Request a Demo <ArrowRight className="w-4 h-4" />
                </Button>
                <Button href="/pricing" variant="secondary" size="lg">
                  View Pricing
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>
    </div>
  );
}
