"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Lock,
  Globe,
  CheckCircle,
  FileCheck,
  Server,
  Eye,
  Database,
  ArrowDown,
  Download,
  Mail,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PageHero } from "@/components/ui/PageHero";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" },
  }),
};

const certifications = [
  {
    icon: Shield,
    name: "SOC 2 Type II",
    description: "Independently audited annual certification covering security, availability, and confidentiality controls.",
    link: "#",
  },
  {
    icon: Globe,
    name: "GDPR Compliant",
    description: "Full compliance with EU data protection regulations including data portability and right to erasure.",
    link: "#",
  },
  {
    icon: Lock,
    name: "ISO 27001",
    description: "International information security management standard with continuous monitoring and improvement.",
    link: "#",
  },
];

const dataHandling = [
  {
    icon: Lock,
    title: "Data Encryption",
    description: "AES-256 encryption at rest, TLS 1.3 in transit. Your data is protected at every layer of our stack.",
  },
  {
    icon: Eye,
    title: "Access Control",
    description: "Role-based access control, SSO/SAML integration, and MFA enforced for all team members.",
  },
  {
    icon: Globe,
    title: "Data Residency",
    description: "Choose your data region: US, EU, or APAC. Data never leaves your selected jurisdiction.",
  },
  {
    icon: Database,
    title: "Data Retention",
    description: "Configurable retention policies with full right to deletion. You control your data lifecycle.",
  },
];

const complianceItems = [
  "Regular penetration testing by third-party security firms",
  "SOC 2 Type II certified infrastructure and processes",
  "GDPR and CCPA compliant data processing agreements",
  "HIPAA-ready configuration for healthcare customers",
  "99.99% uptime SLA available for enterprise plans",
  "24/7 security monitoring and incident response",
  "Annual third-party security audits and reviews",
  "Bug bounty program with responsible disclosure policy",
];

export default function SecurityPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <PageHero
        badge="Security"
        title="Enterprise-Grade"
        titleAccent="Security"
        description="Your data security is our top priority. CogStorm meets the highest industry standards for data protection, privacy, and compliance."
      />

      {/* Compliance Badges */}
      <SectionWrapper>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <Badge>Certifications</Badge>
            <h2 className="mt-4 font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              Industry-Leading <span className="gradient-text">Compliance</span>
            </h2>
            <p className="mt-4 text-muted max-w-2xl mx-auto">
              We maintain the most rigorous security certifications to protect your data and your customers.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                custom={i}
                variants={fadeUp as any}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <GlassCard className="text-center h-full flex flex-col items-center p-8">
                  <div className="w-20 h-20 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6">
                    <cert.icon className="w-10 h-10 text-accent-light" />
                  </div>
                  <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold mb-3">
                    {cert.name}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mb-6 flex-1">
                    {cert.description}
                  </p>
                  <a
                    href={cert.link}
                    className="inline-flex items-center gap-1.5 text-sm text-accent-light hover:text-accent transition-colors font-medium"
                  >
                    View certificate
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Security Architecture */}
      <SectionWrapper className="relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <Badge>Architecture</Badge>
            <h2 className="mt-4 font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              Security <span className="gradient-text">Architecture</span>
            </h2>
            <p className="mt-4 text-muted max-w-2xl mx-auto">
              Multi-layered defense protects your data at every stage of processing.
            </p>
          </motion.div>

          {/* Architecture Diagram */}
          <div className="flex flex-col items-center gap-0">
            {/* Your Data */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-strong rounded-xl px-8 py-4 border border-accent/30 glow"
            >
              <div className="flex items-center gap-3">
                <Server className="w-5 h-5 text-accent-light" />
                <span className="font-[family-name:var(--font-syne)] font-bold text-lg">Your Data</span>
              </div>
            </motion.div>

            {/* Arrow */}
            <motion.div
              initial={{ opacity: 0, scaleY: 0 }}
              whileInView={{ opacity: 1, scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="w-px h-8 bg-gradient-to-b from-accent/60 to-accent/30" />
              <ArrowDown className="w-4 h-4 text-accent/60 -mt-1" />
            </motion.div>

            {/* TLS Layer */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="w-full max-w-md glass rounded-xl px-6 py-3 border border-emerald-500/30 text-center"
            >
              <div className="flex items-center justify-center gap-2">
                <Lock className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-semibold text-emerald-400">TLS 1.3 Encryption</span>
                <Lock className="w-4 h-4 text-emerald-400" />
              </div>
            </motion.div>

            {/* Arrow */}
            <motion.div
              initial={{ opacity: 0, scaleY: 0 }}
              whileInView={{ opacity: 1, scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="flex flex-col items-center"
            >
              <div className="w-px h-8 bg-gradient-to-b from-accent/40 to-accent/20" />
              <ArrowDown className="w-4 h-4 text-accent/40 -mt-1" />
            </motion.div>

            {/* CogStorm Platform */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="w-full glass-strong rounded-2xl p-6 border border-accent/20"
            >
              <p className="text-center font-[family-name:var(--font-syne)] font-bold text-lg mb-5">
                CogStorm Platform
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Database, label: "Data Processing" },
                  { icon: Server, label: "Agent Runtime" },
                  { icon: FileCheck, label: "Audit Logging" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
                    className="glass rounded-xl p-4 text-center border border-white/5"
                  >
                    <item.icon className="w-6 h-6 text-accent-light mx-auto mb-2" />
                    <p className="text-xs font-medium text-muted">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Arrow */}
            <motion.div
              initial={{ opacity: 0, scaleY: 0 }}
              whileInView={{ opacity: 1, scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="flex flex-col items-center"
            >
              <div className="w-px h-8 bg-gradient-to-b from-accent/40 to-accent/20" />
              <ArrowDown className="w-4 h-4 text-accent/40 -mt-1" />
            </motion.div>

            {/* Encrypted Storage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="glass-strong rounded-xl px-8 py-4 border border-emerald-500/30"
            >
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-emerald-400" />
                <span className="font-[family-name:var(--font-syne)] font-bold text-lg">
                  AES-256 Encrypted Storage
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      {/* Data Handling */}
      <SectionWrapper>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <Badge>Data Protection</Badge>
            <h2 className="mt-4 font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              How We Handle <span className="gradient-text">Your Data</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {dataHandling.map((item, i) => (
              <motion.div
                key={item.title}
                custom={i}
                variants={fadeUp as any}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <GlassCard className="h-full">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6 text-accent-light" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold mb-2">
                        {item.title}
                      </h3>
                      <p className="text-muted text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Compliance Checklist */}
      <SectionWrapper className="relative">
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <Badge>Compliance</Badge>
            <h2 className="mt-4 font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              Compliance <span className="gradient-text">Details</span>
            </h2>
          </motion.div>

          <div className="glass-strong rounded-2xl p-8 border border-white/5">
            <div className="grid gap-4">
              {complianceItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-foreground/90 text-sm leading-relaxed">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Trust Center CTA */}
      <SectionWrapper>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-strong rounded-3xl p-10 sm:p-14 text-center border border-accent/20 glow relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent" />
            <div className="relative">
              <Shield className="w-12 h-12 text-accent-light mx-auto mb-6" />
              <h2 className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-bold mb-4">
                Need More <span className="gradient-text">Details?</span>
              </h2>
              <p className="text-muted max-w-xl mx-auto mb-8 leading-relaxed">
                Download our comprehensive security whitepaper or speak directly
                with our security team to learn how CogStorm protects your data.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button size="lg">
                  <Download className="w-4 h-4" />
                  Download Whitepaper
                </Button>
                <Button variant="secondary" size="lg">
                  <Mail className="w-4 h-4" />
                  Contact Security Team
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>
    </main>
  );
}
