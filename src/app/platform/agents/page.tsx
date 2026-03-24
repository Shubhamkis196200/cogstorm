"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PageHero } from "@/components/ui/PageHero";
import {
  DollarSign,
  Users,
  ShoppingCart,
  Scale,
  Headphones,
  BarChart3,
  ShieldCheck,
  Server,
  ArrowRight,
  Settings,
  Rocket,
  Activity,
  CheckCircle2,
} from "lucide-react";

const agents = [
  {
    icon: DollarSign,
    name: "Finance Analyst",
    role: "Autonomous financial operations",
    capabilities: [
      "Invoice processing & matching",
      "Expense auditing & anomaly detection",
      "Financial reporting & forecasting",
    ],
    deployed: 1240,
    color: "from-green-500 to-emerald-400",
  },
  {
    icon: Users,
    name: "HR Coordinator",
    role: "End-to-end people operations",
    capabilities: [
      "Employee onboarding automation",
      "Benefits administration",
      "Compliance tracking & alerts",
    ],
    deployed: 890,
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: ShoppingCart,
    name: "Procurement Buyer",
    role: "Intelligent procurement workflows",
    capabilities: [
      "Vendor evaluation & scoring",
      "Purchase order management",
      "Spend analysis & optimization",
    ],
    deployed: 670,
    color: "from-orange-500 to-amber-400",
  },
  {
    icon: Scale,
    name: "Legal Reviewer",
    role: "AI-powered legal operations",
    capabilities: [
      "Contract analysis & redlining",
      "Compliance checks & flagging",
      "Regulatory monitoring & alerts",
    ],
    deployed: 520,
    color: "from-violet-500 to-purple-400",
  },
  {
    icon: Headphones,
    name: "Support Agent",
    role: "Intelligent customer resolution",
    capabilities: [
      "Ticket resolution & auto-response",
      "Knowledge base management",
      "Smart customer routing",
    ],
    deployed: 2100,
    color: "from-pink-500 to-rose-400",
  },
  {
    icon: BarChart3,
    name: "Data Analyst",
    role: "Automated business intelligence",
    capabilities: [
      "Report generation & scheduling",
      "Trend analysis & predictions",
      "Dashboard creation & updates",
    ],
    deployed: 1560,
    color: "from-cyan-500 to-teal-400",
  },
  {
    icon: ShieldCheck,
    name: "Compliance Officer",
    role: "Continuous compliance assurance",
    capabilities: [
      "Policy enforcement & monitoring",
      "Audit trail documentation",
      "Risk assessment & scoring",
    ],
    deployed: 430,
    color: "from-red-500 to-orange-400",
  },
  {
    icon: Server,
    name: "IT Operations",
    role: "Autonomous infrastructure management",
    capabilities: [
      "System monitoring & alerting",
      "Incident response automation",
      "Access management & provisioning",
    ],
    deployed: 980,
    color: "from-indigo-500 to-blue-400",
  },
];

const deploymentSteps = [
  {
    icon: Settings,
    step: "01",
    title: "Configure",
    description:
      "Select an agent template, connect your data sources, and customize behavior rules to match your workflow.",
  },
  {
    icon: Rocket,
    step: "02",
    title: "Deploy",
    description:
      "One-click deployment to your environment. Agents spin up in under 30 seconds with full enterprise security.",
  },
  {
    icon: Activity,
    step: "03",
    title: "Monitor",
    description:
      "Track performance in real-time via Command. Auto-scaling, self-healing, and continuous optimization built in.",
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

export default function AgentsPage() {
  return (
    <div className="relative">
      {/* Hero */}
      <PageHero
        badge="Agents"
        title="Pre-built AI Workers"
        titleAccent="For Every Role"
        description="Deploy specialized AI agents that handle complex enterprise tasks autonomously. Each agent is trained on millions of domain-specific workflows and ready to work in minutes."
      >
        <Button href="#catalog" size="lg">
          Browse Agents <ArrowRight className="w-4 h-4" />
        </Button>
        <Button href="/platform/studio" variant="secondary" size="lg">
          Build Custom Agent
        </Button>
      </PageHero>

      {/* Stats Bar */}
      <SectionWrapper className="!py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { value: "8", label: "Agent Types" },
              { value: "200+", label: "Enterprise Deployments" },
              { value: "99.7%", label: "Task Success Rate" },
              { value: "<30s", label: "Avg Deploy Time" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-[family-name:var(--font-syne)] text-3xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-sm text-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Agent Catalog */}
      <SectionWrapper id="catalog">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              Agent <span className="gradient-text">Catalog</span>
            </h2>
            <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
              Each agent is purpose-built for its domain, pre-trained on
              enterprise workflows, and ready to deploy today.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants as any}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {agents.map((agent) => (
              <motion.div key={agent.name} variants={itemVariants as any}>
                <GlassCard className="h-full flex flex-col">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${agent.color} flex items-center justify-center shrink-0`}
                    >
                      <agent.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <motion.div
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="w-2 h-2 rounded-full bg-green-400"
                      />
                      <span className="text-xs text-green-400 font-medium">
                        Active
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold">
                    {agent.name}
                  </h3>
                  <p className="text-sm text-muted mt-1 mb-4">{agent.role}</p>

                  {/* Capabilities */}
                  <ul className="space-y-2 mb-6 flex-1">
                    {agent.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 text-sm text-muted"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        {cap}
                      </li>
                    ))}
                  </ul>

                  {/* Footer */}
                  <div className="pt-4 border-t border-white/5">
                    <div className="text-xs text-muted mb-3">
                      Deployed by{" "}
                      <span className="text-foreground font-medium">
                        {agent.deployed.toLocaleString()}
                      </span>{" "}
                      companies
                    </div>
                    <Button variant="secondary" size="sm" className="w-full">
                      Deploy Now <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Deployment Process */}
      <SectionWrapper>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              Deploy in{" "}
              <span className="gradient-text">three simple steps</span>
            </h2>
            <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
              From zero to autonomous agent in under five minutes. No
              engineering team required.
            </p>
          </motion.div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent -translate-y-1/2" />

            <motion.div
              variants={containerVariants as any}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 relative"
            >
              {deploymentSteps.map((step) => (
                <motion.div key={step.title} variants={itemVariants as any}>
                  <GlassCard className="text-center relative" hover={false}>
                    <div className="text-xs font-mono text-accent/60 mb-3">
                      STEP {step.step}
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-5">
                      <step.icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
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
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-cyan-500/5" />
            <div className="relative">
              <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold mb-4">
                Your AI team is{" "}
                <span className="gradient-text">ready to work</span>
              </h2>
              <p className="text-muted text-lg mb-8 max-w-xl mx-auto">
                Deploy your first agent in under five minutes. No credit card
                required for the free tier.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button href="/contact" size="lg">
                  Start Free Pilot <ArrowRight className="w-4 h-4" />
                </Button>
                <Button href="/platform/studio" variant="secondary" size="lg">
                  Build Custom Agent
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>
    </div>
  );
}
