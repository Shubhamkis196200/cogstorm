"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PageHero } from "@/components/ui/PageHero";
import {
  ArrowRight,
  Blocks,
  LayoutTemplate,
  GitBranch,
  Users2,
  TestTube,
  Rocket,
  Mail,
  Brain,
  GitFork,
  AlertTriangle,
  MessageSquare,
  Zap,
  RotateCcw,
  Globe,
  Settings,
  FileText,
  Headphones,
  Laptop,
} from "lucide-react";

/* ────────────────────────────────────────────
   Workflow Designer Mock Data
   ──────────────────────────────────────────── */

const paletteNodes = [
  { icon: Zap, label: "Trigger", color: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
  { icon: Blocks, label: "Action", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  { icon: GitFork, label: "Condition", color: "bg-violet-500/20 text-violet-400 border-violet-500/30" },
  { icon: RotateCcw, label: "Loop", color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" },
  { icon: Globe, label: "API Call", color: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30" },
  { icon: Brain, label: "AI Model", color: "bg-pink-500/20 text-pink-400 border-pink-500/30" },
];

const workflowNodes = [
  {
    id: 1,
    icon: Mail,
    label: "Email Received",
    type: "Trigger",
    color: "border-amber-500/40 bg-amber-500/5",
    x: "left-[10%]",
    y: "top-[35%]",
    delay: 0.3,
  },
  {
    id: 2,
    icon: Brain,
    label: "Classify Intent",
    type: "AI Model",
    color: "border-pink-500/40 bg-pink-500/5",
    x: "left-[33%]",
    y: "top-[35%]",
    delay: 0.5,
  },
  {
    id: 3,
    icon: GitFork,
    label: "Route to Agent",
    type: "Condition",
    color: "border-violet-500/40 bg-violet-500/5",
    x: "left-[56%]",
    y: "top-[35%]",
    delay: 0.7,
  },
  {
    id: 4,
    icon: AlertTriangle,
    label: "Escalate",
    type: "Urgent",
    color: "border-red-500/40 bg-red-500/5",
    x: "left-[78%]",
    y: "top-[12%]",
    delay: 0.9,
  },
  {
    id: 5,
    icon: MessageSquare,
    label: "Auto-respond",
    type: "Normal",
    color: "border-emerald-500/40 bg-emerald-500/5",
    x: "left-[78%]",
    y: "top-[58%]",
    delay: 0.9,
  },
];

const features = [
  {
    icon: Blocks,
    title: "Visual Builder",
    description: "Drag-and-drop nodes to build complex agent workflows without writing a single line of code.",
  },
  {
    icon: LayoutTemplate,
    title: "100+ Templates",
    description: "Start from proven workflow templates for every department and use case.",
  },
  {
    icon: GitBranch,
    title: "Version Control",
    description: "Full git-like versioning for every workflow. Branch, compare, and rollback with confidence.",
  },
  {
    icon: Users2,
    title: "Team Collaboration",
    description: "Real-time multi-user editing, comments, and approval workflows built in.",
  },
  {
    icon: TestTube,
    title: "Testing Suite",
    description: "Simulate workflows with test data before going live. Automated regression testing included.",
  },
  {
    icon: Rocket,
    title: "One-Click Deploy",
    description: "Deploy to production instantly. Automatic rollback if error rates exceed thresholds.",
  },
];

const templates = [
  {
    icon: FileText,
    title: "Invoice Processing",
    category: "Finance",
    nodes: 12,
    rating: 4.9,
    description: "Automated invoice intake, validation, matching, and approval routing.",
  },
  {
    icon: Users2,
    title: "Customer Onboarding",
    category: "Operations",
    nodes: 18,
    rating: 4.8,
    description: "End-to-end customer onboarding with KYC, document collection, and setup.",
  },
  {
    icon: Settings,
    title: "Contract Review",
    category: "Legal",
    nodes: 15,
    rating: 4.7,
    description: "AI-powered contract analysis, risk flagging, and redline suggestions.",
  },
  {
    icon: Headphones,
    title: "IT Helpdesk",
    category: "Support",
    nodes: 10,
    rating: 4.9,
    description: "Ticket triage, auto-resolution for common issues, and smart escalation.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function StudioPage() {
  return (
    <div className="relative">
      {/* Hero */}
      <PageHero
        badge="Studio"
        title="Build Agents"
        titleAccent="Without Code"
        description="The visual workflow designer that turns business logic into autonomous AI agents. Drag, connect, configure, deploy — all without writing a single line of code."
      >
        <Button href="#designer" size="lg">
          Try the Builder <ArrowRight className="w-4 h-4" />
        </Button>
        <Button href="#templates" variant="secondary" size="lg">
          Browse Templates
        </Button>
      </PageHero>

      {/* Workflow Designer Mockup */}
      <SectionWrapper id="designer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              Visual Workflow <span className="gradient-text">Designer</span>
            </h2>
            <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
              Build sophisticated agent workflows with our intuitive drag-and-drop canvas.
            </p>
          </motion.div>

          {/* Designer Interface */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-strong rounded-2xl border border-white/10 overflow-hidden"
          >
            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-xs text-muted font-mono">
                  email-triage-workflow.cog
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-muted/50 px-2 py-1 rounded bg-white/5 border border-white/5">
                  Auto-saved
                </span>
                <div className="w-px h-4 bg-white/10" />
                <span className="text-[10px] text-green-400 px-2 py-1 rounded bg-green-500/10 border border-green-500/20">
                  v2.4 — Live
                </span>
              </div>
            </div>

            <div className="flex min-h-[480px]">
              {/* Left Sidebar — Node Palette */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-48 border-r border-white/5 p-4 bg-white/[0.01] hidden md:block"
              >
                <div className="text-xs font-medium text-muted uppercase tracking-wider mb-4">
                  Components
                </div>
                <div className="space-y-2">
                  {paletteNodes.map((node, i) => (
                    <motion.div
                      key={node.label}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border cursor-grab ${node.color} transition-all hover:scale-[1.03]`}
                    >
                      <node.icon className="w-3.5 h-3.5" />
                      <span className="text-xs font-medium">{node.label}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-6 text-xs font-medium text-muted uppercase tracking-wider mb-3">
                  AI Models
                </div>
                <div className="space-y-2">
                  {["GPT-4o", "Claude 4", "Gemini 2"].map((model, i) => (
                    <motion.div
                      key={model}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 + i * 0.08 }}
                      className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-muted cursor-grab hover:bg-white/10 transition-all"
                    >
                      {model}
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Center Canvas */}
              <div className="flex-1 relative dot-pattern overflow-hidden p-4">
                {/* Connection Lines — SVG */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 800 480"
                  preserveAspectRatio="none"
                >
                  {/* Node 1 → Node 2 */}
                  <motion.line
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    x1="195" y1="195" x2="285" y2="195"
                    stroke="rgba(59,130,246,0.3)" strokeWidth="2" strokeDasharray="6 4"
                  />
                  {/* Node 2 → Node 3 */}
                  <motion.line
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    x1="410" y1="195" x2="470" y2="195"
                    stroke="rgba(59,130,246,0.3)" strokeWidth="2" strokeDasharray="6 4"
                  />
                  {/* Node 3 → Node 4 (up) */}
                  <motion.path
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 1.0 }}
                    d="M 595 175 Q 630 175 630 105 Q 630 80 650 80"
                    fill="none" stroke="rgba(239,68,68,0.3)" strokeWidth="2" strokeDasharray="6 4"
                  />
                  {/* Node 3 → Node 5 (down) */}
                  <motion.path
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 1.0 }}
                    d="M 595 215 Q 630 215 630 310 Q 630 330 650 330"
                    fill="none" stroke="rgba(16,185,129,0.3)" strokeWidth="2" strokeDasharray="6 4"
                  />
                </svg>

                {/* Workflow Nodes */}
                {workflowNodes.map((node) => (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: node.delay }}
                    className={`absolute ${node.x} ${node.y} glass rounded-xl border ${node.color} p-3 min-w-[130px] cursor-pointer hover:scale-105 transition-transform`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <node.icon className="w-4 h-4" />
                      <span className="text-xs font-semibold">{node.label}</span>
                    </div>
                    <div className="text-[10px] text-muted">{node.type}</div>
                    {/* Connection dots */}
                    <div className="absolute top-1/2 -left-1.5 w-3 h-3 rounded-full bg-white/10 border border-white/20 -translate-y-1/2" />
                    <div className="absolute top-1/2 -right-1.5 w-3 h-3 rounded-full bg-accent/30 border border-accent/40 -translate-y-1/2" />
                  </motion.div>
                ))}

                {/* Branch Labels */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2 }}
                  className="absolute right-[12%] top-[3%] text-[10px] text-red-400 font-mono bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20"
                >
                  Urgent Path
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2 }}
                  className="absolute right-[12%] bottom-[18%] text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20"
                >
                  Normal Path
                </motion.div>
              </div>

              {/* Right Sidebar — Configuration Panel */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="w-56 border-l border-white/5 p-4 bg-white/[0.01] hidden lg:block"
              >
                <div className="text-xs font-medium text-muted uppercase tracking-wider mb-4">
                  Node Configuration
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] text-muted uppercase tracking-wider block mb-1.5">
                      Node Name
                    </label>
                    <div className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs">
                      Classify Intent
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] text-muted uppercase tracking-wider block mb-1.5">
                      AI Model
                    </label>
                    <div className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs flex items-center justify-between">
                      <span>Claude 4</span>
                      <span className="text-muted">v</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] text-muted uppercase tracking-wider block mb-1.5">
                      Prompt Template
                    </label>
                    <div className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-muted h-20 overflow-hidden">
                      Classify the following email into: urgent, normal, spam.
                      Extract key entities...
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] text-muted uppercase tracking-wider block mb-1.5">
                      Confidence Threshold
                    </label>
                    <div className="w-full h-2 rounded-full bg-white/5 relative overflow-hidden">
                      <div className="absolute inset-y-0 left-0 w-[85%] bg-accent/60 rounded-full" />
                    </div>
                    <div className="text-[10px] text-muted mt-1 text-right">
                      0.85
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] text-muted uppercase tracking-wider block mb-1.5">
                      Max Retries
                    </label>
                    <div className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs">
                      3
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Features Grid */}
      <SectionWrapper>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              Everything you need to{" "}
              <span className="gradient-text">build agents</span>
            </h2>
            <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
              Studio comes packed with features that make building enterprise-grade
              agents as easy as building a slide deck.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants as any}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature) => (
              <motion.div key={feature.title} variants={itemVariants as any}>
                <GlassCard className="h-full">
                  <feature.icon className="w-8 h-8 text-accent mb-4" />
                  <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Template Gallery */}
      <SectionWrapper id="templates">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              Template <span className="gradient-text">Gallery</span>
            </h2>
            <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
              Start from a proven template and customize it to your needs.
              Built by our solutions team and enterprise partners.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants as any}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {templates.map((template) => (
              <motion.div key={template.title} variants={itemVariants as any}>
                <GlassCard className="h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                      <template.icon className="w-5 h-5 text-accent" />
                    </div>
                    <span className="text-[10px] font-medium text-accent/70 px-2 py-0.5 rounded-full bg-accent/10 border border-accent/20">
                      {template.category}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-syne)] font-bold mb-2">
                    {template.title}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed mb-4 flex-1">
                    {template.description}
                  </p>
                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <span className="text-[10px] text-muted">
                      {template.nodes} nodes
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-amber-400 text-xs">★</span>
                      <span className="text-xs text-muted">{template.rating}</span>
                    </div>
                  </div>
                  <Button variant="secondary" size="sm" className="w-full mt-3">
                    Use Template
                  </Button>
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
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-accent/5" />
            <div className="relative">
              <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold mb-4">
                Build your first agent{" "}
                <span className="gradient-text">in minutes</span>
              </h2>
              <p className="text-muted text-lg mb-8 max-w-xl mx-auto">
                No engineering team needed. Open Studio, pick a template, customize
                it, and deploy. It really is that simple.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button href="/contact" size="lg">
                  Open Studio Free <ArrowRight className="w-4 h-4" />
                </Button>
                <Button href="/platform/agents" variant="secondary" size="lg">
                  Browse Pre-built Agents
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>
    </div>
  );
}
