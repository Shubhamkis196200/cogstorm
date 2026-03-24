"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
  Shield,
  Globe,
  Zap,
  Send,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PageHero } from "@/components/ui/PageHero";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  jobTitle: string;
  companySize: string;
  interest: string;
  message: string;
}

const initialForm: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  company: "",
  jobTitle: "",
  companySize: "",
  interest: "",
  message: "",
};

const companySizes = ["1-50", "51-200", "201-1,000", "1,001-5,000", "5,000+"];
const interests = [
  "CogStorm Agents",
  "CogStorm Studio",
  "CogStorm Command",
  "Full Platform",
];

const contactInfo = [
  { icon: Mail, label: "General", value: "hello@cogstorm.com", href: "mailto:hello@cogstorm.com" },
  { icon: Mail, label: "Sales", value: "sales@cogstorm.com", href: "mailto:sales@cogstorm.com" },
  { icon: Phone, label: "Phone", value: "+1 (415) 555-0142", href: "tel:+14155550142" },
  { icon: MapPin, label: "Office", value: "548 Market St, Suite 400, San Francisco, CA 94104", href: "#" },
];

const trustSignals = [
  { icon: Shield, label: "SOC 2 Certified" },
  { icon: Globe, label: "GDPR Compliant" },
  { icon: Zap, label: "99.9% Uptime SLA" },
];

function InputField({
  label,
  type = "text",
  name,
  value,
  onChange,
  required = true,
  placeholder,
}: {
  label: string;
  type?: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-foreground/80">
        {label}
        {required && <span className="text-accent-light ml-0.5">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/10 text-foreground placeholder:text-white/25 focus:border-accent/60 focus:ring-1 focus:ring-accent/30 focus:outline-none transition-all duration-200 text-sm"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
  placeholder,
  required = true,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-foreground/80">
        {label}
        {required && <span className="text-accent-light ml-0.5">*</span>}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/10 text-foreground focus:border-accent/60 focus:ring-1 focus:ring-accent/30 focus:outline-none transition-all duration-200 text-sm appearance-none cursor-pointer"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12' fill='none'%3E%3Cpath d='M3 4.5L6 7.5L9 4.5' stroke='%23666' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 12px center",
        }}
      >
        <option value="" disabled className="bg-[#0A0A0F] text-white/40">
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-[#0A0A0F] text-white">
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <PageHero
        badge="Contact"
        title="Let's Build"
        titleAccent="Together"
        description="Book a demo, start a trial, or reach out to our team. We'd love to hear from you."
      />

      {/* Main Content */}
      <SectionWrapper>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left: Form (3 cols) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="glass-strong rounded-2xl p-8 sm:p-10 border border-white/5">
                <h2 className="font-[family-name:var(--font-syne)] text-2xl font-bold mb-1">
                  Book a <span className="gradient-text">Demo</span>
                </h2>
                <p className="text-muted text-sm mb-8">
                  Fill out the form and our team will get back to you within 24 hours.
                </p>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="flex flex-col items-center py-16 text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-6">
                        <CheckCircle className="w-8 h-8 text-emerald-400" />
                      </div>
                      <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold mb-2">
                        Demo Request Sent
                      </h3>
                      <p className="text-muted text-sm max-w-sm">
                        Thanks, {form.firstName}! Our team will reach out to{" "}
                        <span className="text-foreground">{form.email}</span>{" "}
                        within 24 hours to schedule your demo.
                      </p>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setForm(initialForm);
                        }}
                        className="mt-6 text-sm text-accent-light hover:text-accent transition-colors"
                      >
                        Submit another request
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="grid gap-5"
                    >
                      {/* Name row */}
                      <div className="grid sm:grid-cols-2 gap-5">
                        <InputField
                          label="First Name"
                          name="firstName"
                          value={form.firstName}
                          onChange={handleChange}
                          placeholder="Jane"
                        />
                        <InputField
                          label="Last Name"
                          name="lastName"
                          value={form.lastName}
                          onChange={handleChange}
                          placeholder="Smith"
                        />
                      </div>

                      <InputField
                        label="Work Email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jane@company.com"
                      />

                      {/* Company row */}
                      <div className="grid sm:grid-cols-2 gap-5">
                        <InputField
                          label="Company Name"
                          name="company"
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Acme Inc."
                        />
                        <InputField
                          label="Job Title"
                          name="jobTitle"
                          value={form.jobTitle}
                          onChange={handleChange}
                          placeholder="VP of Engineering"
                        />
                      </div>

                      {/* Selects row */}
                      <div className="grid sm:grid-cols-2 gap-5">
                        <SelectField
                          label="Company Size"
                          name="companySize"
                          value={form.companySize}
                          onChange={handleChange}
                          options={companySizes}
                          placeholder="Select size"
                        />
                        <SelectField
                          label="Interested In"
                          name="interest"
                          value={form.interest}
                          onChange={handleChange}
                          options={interests}
                          placeholder="Select product"
                        />
                      </div>

                      {/* Message */}
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="message"
                          className="text-sm font-medium text-foreground/80"
                        >
                          Message <span className="text-white/30 font-normal">(optional)</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          rows={4}
                          placeholder="Tell us about your use case or any questions you have..."
                          className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/10 text-foreground placeholder:text-white/25 focus:border-accent/60 focus:ring-1 focus:ring-accent/30 focus:outline-none transition-all duration-200 text-sm resize-none"
                        />
                      </div>

                      {/* Submit */}
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full mt-2 inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-lg bg-accent hover:bg-accent-dark text-white font-medium text-sm transition-all duration-200 glow"
                      >
                        <Send className="w-4 h-4" />
                        Book a Demo
                      </motion.button>

                      <p className="text-xs text-white/30 text-center mt-1">
                        By submitting, you agree to our{" "}
                        <a href="/privacy" className="text-accent-light hover:text-accent transition-colors underline underline-offset-2">
                          Privacy Policy
                        </a>
                        . We&apos;ll never share your information.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Right: Contact Info (2 cols) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-2 flex flex-col gap-8"
            >
              {/* Contact Details */}
              <div>
                <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold mb-6">
                  Get in <span className="gradient-text">Touch</span>
                </h3>
                <div className="flex flex-col gap-5">
                  {contactInfo.map((item, i) => (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                        <item.icon className="w-4 h-4 text-accent-light" />
                      </div>
                      <div>
                        <p className="text-xs text-muted mb-0.5">{item.label}</p>
                        <p className="text-sm text-foreground/90 group-hover:text-accent-light transition-colors">
                          {item.value}
                        </p>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Office Hours */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <GlassCard hover={false} className="border border-white/5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                      <Clock className="w-4 h-4 text-accent-light" />
                    </div>
                    <h4 className="font-[family-name:var(--font-syne)] font-bold">
                      Office Hours
                    </h4>
                  </div>
                  <div className="space-y-2.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted">Monday &ndash; Friday</span>
                      <span className="text-foreground/90 font-medium">9am &ndash; 6pm PT</span>
                    </div>
                    <div className="w-full h-px bg-white/5" />
                    <div className="flex justify-between">
                      <span className="text-muted">Weekend</span>
                      <span className="text-foreground/90 font-medium">Emergency support only</span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>

              {/* Trust Signals */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-wrap gap-3"
              >
                {trustSignals.map((signal) => (
                  <div
                    key={signal.label}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs text-muted"
                  >
                    <signal.icon className="w-3 h-3 text-accent-light" />
                    {signal.label}
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
