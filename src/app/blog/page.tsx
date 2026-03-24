"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PageHero } from "@/components/ui/PageHero";
import {
  Brain,
  Cpu,
  TrendingUp,
  ArrowRight,
  Clock,
  User,
  Calendar,
  Send,
} from "lucide-react";

const categories = [
  "AI Agents",
  "Engineering",
  "Industry Trends",
  "Analysis",
  "Product Updates",
  "Case Studies",
];

const articles = [
  {
    title: "Building Reliable AI Workers: Our Engineering Approach",
    author: "Maya Patel, CTO",
    date: "March 8, 2026",
    readTime: "12 min read",
    category: "Engineering",
    description:
      "Inside CogStorm's approach to building AI agents that enterprises can trust. How we achieve 99.7% accuracy and why reliability is our north star.",
    icon: Cpu,
    gradient: "from-[#3B82F6]/20 via-cyan-500/10 to-teal-500/20",
  },
  {
    title: "CogStorm vs Manual: A Cost Analysis",
    author: "David Kim, VP Sales",
    date: "February 28, 2026",
    readTime: "6 min read",
    category: "Analysis",
    description:
      "A detailed breakdown comparing the cost of traditional back-office operations with CogStorm-automated workflows. Spoiler: the savings are substantial.",
    icon: TrendingUp,
    gradient: "from-[#3B82F6]/20 via-orange-500/10 to-amber-500/20",
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0F]">
      {/* Hero */}
      <PageHero
        badge="Blog"
        title="Insights &"
        titleAccent="Research"
        description="Deep dives into AI agents, enterprise automation, and the future of work"
      />

      {/* Featured Article */}
      <SectionWrapper className="!pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.a
            href="#"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group block"
          >
            <div className="glass-strong rounded-3xl overflow-hidden transition-all duration-300 hover:glow-strong">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Cover Image */}
                <div className="relative h-64 lg:h-full min-h-[320px] bg-gradient-to-br from-[#3B82F6]/20 via-purple-500/15 to-purple-500/20 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 dot-pattern opacity-30" />
                  <motion.div
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    transition={{ duration: 0.4 }}
                  >
                    <Brain className="w-24 h-24 text-[#3B82F6]/60 group-hover:text-[#3B82F6]/80 transition-colors duration-300" />
                  </motion.div>
                  <div className="absolute top-6 left-6">
                    <Badge>Featured</Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20">
                      Industry Trends
                    </Badge>
                  </div>

                  <h2 className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white group-hover:text-[#3B82F6] transition-colors duration-300">
                    The Rise of AI Agents in Enterprise
                  </h2>

                  <p className="mt-4 text-muted leading-relaxed text-base lg:text-lg">
                    How autonomous AI agents are reshaping enterprise operations,
                    from back-office automation to strategic decision support. A
                    comprehensive look at the market, technology, and what&apos;s
                    next.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      Alex Chen, CEO
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      March 15, 2026
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      8 min read
                    </span>
                  </div>

                  <div className="mt-8">
                    <span className="inline-flex items-center gap-2 text-[#3B82F6] font-medium group-hover:gap-3 transition-all duration-300">
                      Read article
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.a>
        </div>
      </SectionWrapper>

      {/* Article Grid */}
      <SectionWrapper className="!pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {articles.map((article, index) => (
              <motion.a
                key={article.title}
                href="#"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group block"
              >
                <GlassCard className="!p-0 overflow-hidden h-full">
                  {/* Cover */}
                  <div
                    className={`relative h-52 bg-gradient-to-br ${article.gradient} flex items-center justify-center overflow-hidden`}
                  >
                    <div className="absolute inset-0 grid-pattern opacity-20" />
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: -3 }}
                      transition={{ duration: 0.3 }}
                    >
                      <article.icon className="w-16 h-16 text-[#3B82F6]/50 group-hover:text-[#3B82F6]/80 transition-colors duration-300" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6 lg:p-8">
                    <Badge
                      className={
                        article.category === "Engineering"
                          ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
                          : "bg-orange-500/10 text-orange-400 border-orange-500/20"
                      }
                    >
                      {article.category}
                    </Badge>

                    <h3 className="mt-4 font-[family-name:var(--font-syne)] text-xl lg:text-2xl font-bold tracking-tight text-white group-hover:text-[#3B82F6] transition-colors duration-300 leading-tight">
                      {article.title}
                    </h3>

                    <p className="mt-3 text-muted text-sm leading-relaxed line-clamp-3">
                      {article.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-muted">
                      <span className="flex items-center gap-1.5">
                        <User className="w-3 h-3" />
                        {article.author}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        {article.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3 h-3" />
                        {article.readTime}
                      </span>
                    </div>

                    <div className="mt-6 pt-5 border-t border-white/5">
                      <span className="inline-flex items-center gap-2 text-sm text-[#3B82F6] font-medium group-hover:gap-3 transition-all duration-300">
                        Read article
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </motion.a>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Categories */}
      <SectionWrapper className="!pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h3 className="font-[family-name:var(--font-syne)] text-lg font-semibold text-white mb-6">
              Browse by Topic
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {categories.map((category, index) => (
                <motion.a
                  key={category}
                  href="#"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="px-5 py-2.5 rounded-full glass text-sm text-muted hover:text-white hover:border-[#3B82F6]/30 border border-transparent transition-all duration-200"
                >
                  {category}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Newsletter */}
      <SectionWrapper>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative glass-strong rounded-3xl p-10 sm:p-16 text-center overflow-hidden"
          >
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/5 via-transparent to-purple-500/5" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[#3B82F6]/8 rounded-full blur-[100px]" />

            <div className="relative">
              <Badge>Newsletter</Badge>

              <h2 className="mt-6 font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Stay ahead of the curve
              </h2>

              <p className="mt-4 text-muted text-lg max-w-xl mx-auto leading-relaxed">
                Get weekly insights on AI agents, automation strategies, and
                enterprise innovation.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="w-full sm:flex-1 px-5 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-[#3B82F6]/50 focus:ring-1 focus:ring-[#3B82F6]/30 transition-all duration-200 text-sm"
                />
                <Button variant="primary" size="md" className="w-full sm:w-auto whitespace-nowrap">
                  <Send className="w-4 h-4" />
                  Subscribe
                </Button>
              </div>

              <p className="mt-4 text-xs text-muted/60">
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>
    </main>
  );
}
