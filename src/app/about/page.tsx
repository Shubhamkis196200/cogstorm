"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PageHero } from "@/components/ui/PageHero";
import {
  Shield,
  Building2,
  Users,
  Lock,
  ArrowRight,
  Sparkles,
  Target,
  Heart,
} from "lucide-react";

/* ─── Team data ─── */
const team = [
  {
    name: "Alex Chen",
    title: "CEO & Co-founder",
    bio: "Former VP Engineering at Scale AI. Stanford CS.",
    initials: "AC",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    name: "Maya Patel",
    title: "CTO & Co-founder",
    bio: "Ex-Google Brain researcher. PhD MIT AI Lab.",
    initials: "MP",
    gradient: "from-purple-500 to-pink-400",
  },
  {
    name: "James Wright",
    title: "VP Engineering",
    bio: "Built infrastructure at Stripe. 15 years distributed systems.",
    initials: "JW",
    gradient: "from-green-500 to-emerald-400",
  },
  {
    name: "Sofia Rodriguez",
    title: "VP Product",
    bio: "Former PM at Anthropic. Product leader for 10+ years.",
    initials: "SR",
    gradient: "from-orange-500 to-yellow-400",
  },
  {
    name: "David Kim",
    title: "VP Sales",
    bio: "Built GTM at Datadog from $10M to $500M ARR.",
    initials: "DK",
    gradient: "from-red-500 to-rose-400",
  },
  {
    name: "Priya Sharma",
    title: "VP AI Research",
    bio: "Published 40+ papers on LLM agents. Ex-DeepMind.",
    initials: "PS",
    gradient: "from-indigo-500 to-violet-400",
  },
];

/* ─── Values data ─── */
const values = [
  {
    icon: Shield,
    title: "Reliability First",
    description: "AI that works 99.7% of the time, every time",
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    icon: Building2,
    title: "Enterprise Grade",
    description: "SOC 2, HIPAA, GDPR compliant from day one",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    icon: Users,
    title: "Human in the Loop",
    description: "AI augments your team, never replaces judgment",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
  {
    icon: Lock,
    title: "Open by Default",
    description: "Open APIs, no vendor lock-in, your data is yours",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
  },
];

/* ─── Investors ─── */
const investors = [
  "Sequoia Capital",
  "Andreessen Horowitz",
  "Accel",
  "Y Combinator",
];

/* ─── Stagger animation container ─── */
const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <PageHero
        badge="About"
        title="Building the Future of"
        titleAccent="Enterprise AI"
        description="We're on a mission to make AI agents accessible, reliable, and transformative for every enterprise."
      />

      {/* ─── Mission ─── */}
      <SectionWrapper id="mission">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-accent/5 rounded-3xl blur-2xl" />
              <div className="relative glass-strong rounded-3xl p-10 sm:p-14">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="flex justify-center mb-6"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Target className="text-accent-light" size={24} />
                  </div>
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-bold mb-6"
                >
                  Our Mission
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="text-lg sm:text-xl text-gray-300 leading-relaxed"
                >
                  We believe every enterprise should have access to AI workers
                  that are as reliable as their best employees — and available
                  24/7. CogStorm is building the infrastructure to make that a
                  reality.
                </motion.p>
              </div>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      {/* ─── Team ─── */}
      <SectionWrapper id="team">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge>Team</Badge>
            <h2 className="mt-6 font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              The people behind{" "}
              <span className="gradient-text">CogStorm</span>
            </h2>
            <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
              World-class operators and researchers united by a shared vision for
              the future of enterprise AI.
            </p>
          </motion.div>

          <motion.div
            variants={stagger as any as any}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {team.map((member) => (
              <motion.div key={member.name} variants={fadeUp as any}>
                <GlassCard className="text-center !p-8">
                  {/* Avatar circle with gradient + initials */}
                  <div className="flex justify-center mb-5">
                    <div
                      className={`w-20 h-20 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center shadow-lg`}
                    >
                      <span className="text-white text-xl font-bold font-[family-name:var(--font-syne)]">
                        {member.initials}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-100">
                    {member.name}
                  </h3>
                  <p className="text-sm text-accent-light font-medium mt-1">
                    {member.title}
                  </p>
                  <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                    {member.bio}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </SectionWrapper>

      {/* ─── Investors ─── */}
      <SectionWrapper id="investors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge>Investors</Badge>
            <h2 className="mt-6 font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              Backed by <span className="gradient-text">the best</span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger as any as any}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
          >
            {investors.map((investor) => (
              <motion.div key={investor} variants={fadeUp as any}>
                <div className="glass rounded-xl p-6 flex items-center justify-center h-24 hover:glow transition-all duration-300">
                  <span className="text-lg font-bold text-gray-300 font-[family-name:var(--font-syne)] text-center">
                    {investor}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent/10 border border-accent/20">
              <Sparkles size={16} className="text-accent-light" />
              <span className="text-sm font-medium text-accent-light">
                Series B: $85M raised to date
              </span>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* ─── Values ─── */}
      <SectionWrapper id="values">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge>Values</Badge>
            <h2 className="mt-6 font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold">
              What we <span className="gradient-text">stand for</span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger as any as any}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <motion.div key={value.title} variants={fadeUp as any}>
                  <GlassCard className="!p-8">
                    <div
                      className={`w-12 h-12 rounded-xl ${value.bg} flex items-center justify-center mb-5`}
                    >
                      <Icon className={value.color} size={24} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-100 font-[family-name:var(--font-syne)]">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-gray-400 leading-relaxed">
                      {value.description}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </SectionWrapper>

      {/* ─── Careers CTA ─── */}
      <SectionWrapper id="careers">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl"
          >
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[300px] bg-accent/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[200px] bg-purple-500/10 rounded-full blur-[80px]" />

            <div className="relative glass-strong rounded-3xl p-10 sm:p-16 text-center">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex justify-center mb-6"
              >
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <Heart className="text-accent-light" size={28} />
                </div>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold mb-4"
              >
                Join us
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-lg text-gray-300 max-w-xl mx-auto mb-8"
              >
                We&apos;re hiring across engineering, product, and
                go-to-market. Help us build the next generation of enterprise
                AI.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <Button href="/careers" variant="primary" size="lg">
                  See open roles <ArrowRight size={18} />
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>
    </div>
  );
}
