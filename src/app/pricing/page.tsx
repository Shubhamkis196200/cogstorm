"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PageHero } from "@/components/ui/PageHero";
import {
  Check,
  ArrowRight,
  ChevronDown,
  Sparkles,
  Zap,
  Building2,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  cta: string;
  ctaHref: string;
  ctaVariant: "primary" | "secondary";
  popular?: boolean;
}

const tiers: PricingTier[] = [
  {
    name: "Starter",
    price: "$499",
    period: "/mo",
    description: "For teams getting started with AI agents",
    icon: <Zap className="w-5 h-5" />,
    features: [
      "Up to 5 agents",
      "10,000 tasks/month",
      "Email support",
      "Basic analytics",
      "1 workspace",
      "Community templates",
      "API access",
    ],
    cta: "Start Free Trial",
    ctaHref: "#",
    ctaVariant: "secondary",
  },
  {
    name: "Pro",
    price: "$1,999",
    period: "/mo",
    description: "For growing teams that need scale",
    icon: <Sparkles className="w-5 h-5" />,
    features: [
      "Up to 25 agents",
      "100,000 tasks/month",
      "Priority support + Slack",
      "Advanced analytics + Command dashboard",
      "5 workspaces",
      "Custom templates + Studio access",
      "API access + webhooks",
      "SSO + SAML",
      "99.9% SLA",
    ],
    cta: "Start Free Trial",
    ctaHref: "#",
    ctaVariant: "primary",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations with complex requirements",
    icon: <Building2 className="w-5 h-5" />,
    features: [
      "Unlimited agents",
      "Unlimited tasks",
      "Dedicated success manager",
      "Custom integrations",
      "Unlimited workspaces",
      "Custom model training",
      "On-premise deployment option",
      "SOC 2 + HIPAA compliance",
      "Custom SLA (99.99%)",
      "Dedicated infrastructure",
    ],
    cta: "Contact Sales",
    ctaHref: "#",
    ctaVariant: "secondary",
  },
];

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What counts as a task?",
    answer:
      "A task is any discrete action an agent performs, such as processing a document, sending an email, extracting data from a file, or making an API call. Compound workflows that chain multiple steps count as one task per step executed. You can monitor usage in real time from your dashboard.",
  },
  {
    question: "Can I switch plans?",
    answer:
      "Yes, upgrade or downgrade anytime from your billing settings. Upgrades take effect immediately and you are billed the prorated difference. Downgrades apply at the start of your next billing cycle so you keep access to higher-tier features until then.",
  },
  {
    question: "Do you offer annual billing?",
    answer:
      "Yes, save 20% with annual billing. Starter drops to $399/mo and Pro to $1,599/mo when billed annually. Enterprise contracts are custom-quoted with flexible payment terms.",
  },
  {
    question: "What's included in the free trial?",
    answer:
      "14-day free trial of the Pro plan with full features, no credit card required. You get access to 25 agents, 100,000 tasks, all templates, and priority support so you can evaluate CogStorm with your real workloads.",
  },
  {
    question: "Is there a setup fee?",
    answer:
      "No, zero setup fees on any plan. You can be up and running in minutes with our guided onboarding. Enterprise customers get a dedicated success manager for white-glove implementation at no extra charge.",
  },
  {
    question: "What integrations are included?",
    answer:
      "All plans include our core integrations: Slack, Microsoft Teams, Google Workspace, Salesforce, HubSpot, Jira, and 40+ more via our connector library. Enterprise plans additionally support custom integrations, on-premise connectors, and dedicated webhook endpoints.",
  },
];

/* ------------------------------------------------------------------ */
/*  FAQ Accordion item                                                 */
/* ------------------------------------------------------------------ */

function FAQAccordion({
  item,
  isOpen,
  onToggle,
  index,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      className="border-b border-white/[0.06]"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-base font-medium text-white group-hover:text-accent-light transition-colors">
          {item.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-muted shrink-0 ml-4" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-muted leading-relaxed pr-8">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-[#0A0A0F] text-white">
      {/* Hero */}
      <PageHero
        badge="Pricing"
        title="Simple, Transparent"
        titleAccent="Pricing"
        description="Start small, scale as you grow. No hidden fees."
      />

      {/* ============================================================ */}
      {/*  Pricing tiers                                                */}
      {/* ============================================================ */}
      <SectionWrapper className="!pt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
            {tiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className={`relative ${tier.popular ? "md:-mt-4 md:mb-[-16px]" : ""}`}
              >
                {/* Popular badge */}
                {tier.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                    <Badge className="!bg-accent !text-white !border-accent shadow-lg shadow-accent/25">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <div
                  className={`relative rounded-2xl p-[1px] ${
                    tier.popular
                      ? "bg-gradient-to-b from-accent via-accent/50 to-accent/10 shadow-[0_0_60px_-12px_rgba(59,130,246,0.4)]"
                      : ""
                  }`}
                >
                  <div
                    className={`rounded-2xl p-6 sm:p-8 h-full ${
                      tier.popular
                        ? "bg-[#0d0d18] glass-strong"
                        : "glass"
                    }`}
                  >
                    {/* Tier header */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-accent/10 text-accent-light">
                        {tier.icon}
                      </div>
                      <h3 className="text-lg font-semibold font-[family-name:var(--font-syne)]">
                        {tier.name}
                      </h3>
                    </div>

                    {/* Price */}
                    <div className="mb-2">
                      <span className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-syne)] tracking-tight">
                        {tier.price}
                      </span>
                      {tier.period && (
                        <span className="text-muted text-lg">{tier.period}</span>
                      )}
                    </div>
                    <p className="text-sm text-muted mb-6">
                      {tier.description}
                    </p>

                    {/* CTA */}
                    <Button
                      href={tier.ctaHref}
                      variant={tier.ctaVariant}
                      size="lg"
                      className="w-full mb-8"
                    >
                      {tier.cta}
                      <ArrowRight className="w-4 h-4" />
                    </Button>

                    {/* Features */}
                    <ul className="space-y-3">
                      {tier.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm"
                        >
                          <Check className="w-4 h-4 text-accent-light shrink-0 mt-0.5" />
                          <span className="text-muted">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ============================================================ */}
      {/*  FAQ                                                          */}
      {/* ============================================================ */}
      <SectionWrapper className="border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-syne)]">
              Frequently Asked{" "}
              <span className="gradient-text">Questions</span>
            </h2>
          </motion.div>

          <div className="divide-y divide-white/[0.06] border-t border-white/[0.06]">
            {faqs.map((faq, i) => (
              <FAQAccordion
                key={faq.question}
                item={faq}
                index={i}
                isOpen={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ============================================================ */}
      {/*  Bottom CTA                                                   */}
      {/* ============================================================ */}
      <SectionWrapper className="border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <GlassCard hover={false} className="!p-10 sm:!p-14 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-syne)]">
              Not sure which plan?
            </h2>
            <p className="mt-4 text-muted text-lg max-w-md mx-auto">
              Let us help you find the right fit for your team and workloads.
            </p>
            <div className="mt-8">
              <Button href="#" variant="primary" size="lg">
                Talk to Sales <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </GlassCard>
        </div>
      </SectionWrapper>
    </main>
  );
}
