"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PageHero } from "@/components/ui/PageHero";
import {
  BookOpen,
  Key,
  Bot,
  ListTodo,
  GitBranch,
  Webhook,
  Package,
  Copy,
  Check,
  ChevronRight,
  Zap,
  ArrowRight,
} from "lucide-react";

/* ─── Syntax-highlighted code block ─── */
function CodeBlock({
  children,
  language = "typescript",
  className = "",
}: {
  children: React.ReactNode;
  language?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text =
      typeof children === "string"
        ? children
        : (document.querySelector(".code-content")?.textContent ?? "");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`relative group rounded-xl overflow-hidden ${className}`}>
      <div className="flex items-center justify-between px-4 py-2 bg-[#0D1117] border-b border-white/5">
        <span className="text-xs text-gray-500 font-mono">{language}</span>
        <button
          onClick={handleCopy}
          className="text-gray-500 hover:text-gray-300 transition-colors"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </button>
      </div>
      <pre className="bg-[#0D1117] p-4 overflow-x-auto text-sm leading-relaxed font-mono code-content">
        <code>{children}</code>
      </pre>
    </div>
  );
}

/* ─── HTTP Method Badge ─── */
function MethodBadge({ method }: { method: string }) {
  const colors: Record<string, string> = {
    GET: "bg-green-500/15 text-green-400 border-green-500/30",
    POST: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    PUT: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    PATCH: "bg-orange-500/15 text-orange-400 border-orange-500/30",
    DELETE: "bg-red-500/15 text-red-400 border-red-500/30",
  };
  return (
    <span
      className={`inline-block px-2.5 py-0.5 text-xs font-bold font-mono rounded border ${colors[method] ?? "bg-gray-500/15 text-gray-400 border-gray-500/30"}`}
    >
      {method}
    </span>
  );
}

/* ─── Endpoint Block ─── */
function Endpoint({
  method,
  path,
  description,
  request,
  response,
}: {
  method: string;
  path: string;
  description: string;
  request?: React.ReactNode;
  response?: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="border border-white/5 rounded-xl overflow-hidden mb-4"
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 px-5 py-4 bg-white/[0.02] hover:bg-white/[0.04] transition-colors text-left"
      >
        <MethodBadge method={method} />
        <code className="text-sm font-mono text-gray-300">{path}</code>
        <span className="text-sm text-gray-500 ml-auto hidden sm:block">
          {description}
        </span>
        <ChevronRight
          size={16}
          className={`text-gray-500 transition-transform ${expanded ? "rotate-90" : ""}`}
        />
      </button>
      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="px-5 pb-5 space-y-4"
        >
          <p className="text-sm text-gray-400 sm:hidden">{description}</p>
          {request && (
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Request Body
              </p>
              {request}
            </div>
          )}
          {response && (
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Response
              </p>
              {response}
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}

/* ─── Sidebar nav items ─── */
const navSections = [
  { id: "getting-started", label: "Getting Started", icon: BookOpen },
  { id: "authentication", label: "Authentication", icon: Key },
  { id: "agents-api", label: "Agents API", icon: Bot },
  { id: "tasks-api", label: "Tasks API", icon: ListTodo },
  { id: "workflows-api", label: "Workflows API", icon: GitBranch },
  { id: "webhooks", label: "Webhooks", icon: Webhook },
  { id: "sdks", label: "SDKs", icon: Package },
  { id: "rate-limits", label: "Rate Limits", icon: Zap },
];

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState("getting-started");

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <PageHero
        badge="Documentation"
        title="Build with"
        titleAccent="CogStorm API"
        description="Everything you need to integrate CogStorm into your workflows"
      >
        <Button href="#getting-started" variant="primary" size="md">
          Quick Start <ArrowRight size={16} />
        </Button>
        <Button href="https://github.com/cogstorm" variant="secondary" size="md">
          GitHub
        </Button>
      </PageHero>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="flex gap-10">
          {/* ─── Sidebar (desktop) ─── */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="hidden lg:block w-64 shrink-0"
          >
            <nav className="sticky top-28 space-y-1">
              {navSections.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 text-left ${
                      isActive
                        ? "bg-accent/10 text-accent-light border border-accent/20"
                        : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
                    }`}
                  >
                    <Icon size={16} />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </motion.aside>

          {/* ─── Main content ─── */}
          <main className="flex-1 min-w-0">
            {/* Getting Started */}
            <SectionWrapper id="getting-started">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-[family-name:var(--font-syne)] text-3xl font-bold mb-2">
                  Getting Started
                </h2>
                <p className="text-gray-400 mb-8">
                  Install the SDK and deploy your first agent in under 5 minutes.
                </p>

                <h3 className="text-lg font-semibold mb-3 text-gray-200">
                  Installation
                </h3>
                <CodeBlock language="bash">
                  <span className="text-green-400">npm install</span>{" "}
                  <span className="text-yellow-300">@cogstorm/sdk</span>
                </CodeBlock>

                <h3 className="text-lg font-semibold mb-3 mt-10 text-gray-200">
                  Quick Start
                </h3>
                <CodeBlock language="typescript">
                  <span className="text-purple-400">import</span>
                  {" { "}
                  <span className="text-yellow-300">CogStorm</span>
                  {" } "}
                  <span className="text-purple-400">from</span>{" "}
                  <span className="text-green-400">
                    &apos;@cogstorm/sdk&apos;
                  </span>
                  ;{"\n\n"}
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-blue-400">client</span>{" "}
                  <span className="text-purple-400">=</span>{" "}
                  <span className="text-purple-400">new</span>{" "}
                  <span className="text-yellow-300">CogStorm</span>
                  {"({\n"}
                  {"  "}
                  <span className="text-blue-400">apiKey</span>:{" "}
                  <span className="text-yellow-300">process</span>.
                  <span className="text-blue-400">env</span>.
                  <span className="text-blue-400">COGSTORM_API_KEY</span>,
                  {"\n});\n\n"}
                  <span className="text-gray-500">{"// Deploy an agent"}</span>
                  {"\n"}
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-blue-400">agent</span>{" "}
                  <span className="text-purple-400">=</span>{" "}
                  <span className="text-purple-400">await</span>{" "}
                  <span className="text-blue-400">client</span>.
                  <span className="text-yellow-300">agents</span>.
                  <span className="text-yellow-300">deploy</span>
                  {"({\n"}
                  {"  "}
                  <span className="text-blue-400">type</span>:{" "}
                  <span className="text-green-400">
                    &apos;finance-analyst&apos;
                  </span>
                  ,{"\n"}
                  {"  "}
                  <span className="text-blue-400">name</span>:{" "}
                  <span className="text-green-400">
                    &apos;Invoice Processor&apos;
                  </span>
                  ,{"\n"}
                  {"  "}
                  <span className="text-blue-400">config</span>: {"{\n"}
                  {"    "}
                  <span className="text-blue-400">model</span>:{" "}
                  <span className="text-green-400">
                    &apos;cogstorm-v3&apos;
                  </span>
                  ,{"\n"}
                  {"    "}
                  <span className="text-blue-400">memory</span>:{" "}
                  <span className="text-yellow-300">true</span>,{"\n"}
                  {"  },\n});\n\n"}
                  <span className="text-gray-500">{"// Assign a task"}</span>
                  {"\n"}
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-blue-400">task</span>{" "}
                  <span className="text-purple-400">=</span>{" "}
                  <span className="text-purple-400">await</span>{" "}
                  <span className="text-blue-400">client</span>.
                  <span className="text-yellow-300">tasks</span>.
                  <span className="text-yellow-300">create</span>
                  {"({\n"}
                  {"  "}
                  <span className="text-blue-400">agentId</span>:{" "}
                  <span className="text-blue-400">agent</span>.
                  <span className="text-blue-400">id</span>,{"\n"}
                  {"  "}
                  <span className="text-blue-400">type</span>:{" "}
                  <span className="text-green-400">
                    &apos;process-invoice&apos;
                  </span>
                  ,{"\n"}
                  {"  "}
                  <span className="text-blue-400">input</span>: {"{ "}
                  <span className="text-blue-400">documentUrl</span>:{" "}
                  <span className="text-green-400">
                    &apos;https://...&apos;
                  </span>
                  {" },\n});\n"}
                </CodeBlock>
              </motion.div>
            </SectionWrapper>

            {/* Authentication */}
            <SectionWrapper id="authentication">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-[family-name:var(--font-syne)] text-3xl font-bold mb-2">
                  Authentication
                </h2>
                <p className="text-gray-400 mb-8">
                  All API requests require a Bearer token. Include your API key in the{" "}
                  <code className="text-accent-light bg-accent/10 px-1.5 py-0.5 rounded text-sm">
                    Authorization
                  </code>{" "}
                  header.
                </p>

                <CodeBlock language="bash">
                  <span className="text-gray-500">
                    # Include your API key in every request
                  </span>
                  {"\n"}
                  <span className="text-green-400">curl</span>{" "}
                  <span className="text-yellow-300">
                    https://api.cogstorm.com/v1/agents
                  </span>{" "}
                  \{"\n"}
                  {"  "}
                  <span className="text-blue-400">-H</span>{" "}
                  <span className="text-green-400">
                    &quot;Authorization: Bearer cs_live_your_api_key&quot;
                  </span>{" "}
                  \{"\n"}
                  {"  "}
                  <span className="text-blue-400">-H</span>{" "}
                  <span className="text-green-400">
                    &quot;Content-Type: application/json&quot;
                  </span>
                </CodeBlock>

                <div className="mt-8 grid sm:grid-cols-2 gap-4">
                  <GlassCard hover={false} className="!p-5">
                    <h4 className="font-semibold text-gray-200 mb-2">
                      Live Keys
                    </h4>
                    <p className="text-sm text-gray-400">
                      Prefix:{" "}
                      <code className="text-green-400 bg-green-400/10 px-1.5 py-0.5 rounded">
                        cs_live_
                      </code>{" "}
                      — Use in production. Requests are billed.
                    </p>
                  </GlassCard>
                  <GlassCard hover={false} className="!p-5">
                    <h4 className="font-semibold text-gray-200 mb-2">
                      Test Keys
                    </h4>
                    <p className="text-sm text-gray-400">
                      Prefix:{" "}
                      <code className="text-yellow-300 bg-yellow-300/10 px-1.5 py-0.5 rounded">
                        cs_test_
                      </code>{" "}
                      — Use in development. No charges.
                    </p>
                  </GlassCard>
                </div>

                <div className="mt-6 p-4 rounded-xl bg-yellow-500/5 border border-yellow-500/20">
                  <p className="text-sm text-yellow-300/80">
                    <strong>Security tip:</strong> Never expose API keys in
                    client-side code. Use environment variables and server-side
                    requests only.
                  </p>
                </div>
              </motion.div>
            </SectionWrapper>

            {/* Agents API */}
            <SectionWrapper id="agents-api">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-[family-name:var(--font-syne)] text-3xl font-bold mb-2">
                  Agents API
                </h2>
                <p className="text-gray-400 mb-8">
                  Create, manage, and monitor AI agents programmatically.
                </p>

                <Endpoint
                  method="POST"
                  path="/api/v1/agents"
                  description="Create a new agent"
                  request={
                    <CodeBlock language="json">
                      {"{\n"}
                      {"  "}
                      <span className="text-blue-400">
                        &quot;type&quot;
                      </span>
                      : <span className="text-green-400">&quot;finance-analyst&quot;</span>,{"\n"}
                      {"  "}
                      <span className="text-blue-400">
                        &quot;name&quot;
                      </span>
                      : <span className="text-green-400">&quot;Invoice Processor&quot;</span>,{"\n"}
                      {"  "}
                      <span className="text-blue-400">
                        &quot;config&quot;
                      </span>
                      : {"{\n"}
                      {"    "}
                      <span className="text-blue-400">
                        &quot;model&quot;
                      </span>
                      : <span className="text-green-400">&quot;cogstorm-v3&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">
                        &quot;memory&quot;
                      </span>
                      : <span className="text-yellow-300">true</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">
                        &quot;tools&quot;
                      </span>
                      : [<span className="text-green-400">&quot;web-search&quot;</span>, <span className="text-green-400">&quot;calculator&quot;</span>]{"\n"}
                      {"  }\n}"}
                    </CodeBlock>
                  }
                  response={
                    <CodeBlock language="json">
                      {"{\n"}
                      {"  "}
                      <span className="text-blue-400">
                        &quot;data&quot;
                      </span>
                      : {"{\n"}
                      {"    "}
                      <span className="text-blue-400">
                        &quot;id&quot;
                      </span>
                      : <span className="text-green-400">&quot;agt_7xKj9mPqR2&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">
                        &quot;type&quot;
                      </span>
                      : <span className="text-green-400">&quot;finance-analyst&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">
                        &quot;name&quot;
                      </span>
                      : <span className="text-green-400">&quot;Invoice Processor&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">
                        &quot;status&quot;
                      </span>
                      : <span className="text-green-400">&quot;deploying&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">
                        &quot;created_at&quot;
                      </span>
                      : <span className="text-green-400">&quot;2026-03-24T10:30:00Z&quot;</span>{"\n"}
                      {"  }\n}"}
                    </CodeBlock>
                  }
                />

                <Endpoint
                  method="GET"
                  path="/api/v1/agents"
                  description="List all agents"
                  response={
                    <CodeBlock language="json">
                      {"{\n"}
                      {"  "}
                      <span className="text-blue-400">&quot;data&quot;</span>: [{"{\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;id&quot;</span>: <span className="text-green-400">&quot;agt_7xKj9mPqR2&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;name&quot;</span>: <span className="text-green-400">&quot;Invoice Processor&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;status&quot;</span>: <span className="text-green-400">&quot;active&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;tasks_completed&quot;</span>: <span className="text-yellow-300">1847</span>{"\n"}
                      {"  }],\n"}
                      {"  "}
                      <span className="text-blue-400">&quot;meta&quot;</span>: {"{ "}
                      <span className="text-blue-400">&quot;page&quot;</span>: <span className="text-yellow-300">1</span>, <span className="text-blue-400">&quot;total&quot;</span>: <span className="text-yellow-300">12</span>{" }\n}"}
                    </CodeBlock>
                  }
                />

                <Endpoint
                  method="GET"
                  path="/api/v1/agents/:id"
                  description="Get agent details"
                  response={
                    <CodeBlock language="json">
                      {"{\n"}
                      {"  "}
                      <span className="text-blue-400">&quot;data&quot;</span>: {"{\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;id&quot;</span>: <span className="text-green-400">&quot;agt_7xKj9mPqR2&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;name&quot;</span>: <span className="text-green-400">&quot;Invoice Processor&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;status&quot;</span>: <span className="text-green-400">&quot;active&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;uptime&quot;</span>: <span className="text-green-400">&quot;99.7%&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;memory_usage_mb&quot;</span>: <span className="text-yellow-300">256</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;tasks_completed&quot;</span>: <span className="text-yellow-300">1847</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;avg_response_ms&quot;</span>: <span className="text-yellow-300">142</span>{"\n"}
                      {"  }\n}"}
                    </CodeBlock>
                  }
                />

                <Endpoint
                  method="DELETE"
                  path="/api/v1/agents/:id"
                  description="Delete an agent"
                  response={
                    <CodeBlock language="json">
                      {"{\n"}
                      {"  "}
                      <span className="text-blue-400">&quot;data&quot;</span>: {"{ "}
                      <span className="text-blue-400">&quot;id&quot;</span>: <span className="text-green-400">&quot;agt_7xKj9mPqR2&quot;</span>, <span className="text-blue-400">&quot;deleted&quot;</span>: <span className="text-yellow-300">true</span>{" }\n}"}
                    </CodeBlock>
                  }
                />
              </motion.div>
            </SectionWrapper>

            {/* Tasks API */}
            <SectionWrapper id="tasks-api">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-[family-name:var(--font-syne)] text-3xl font-bold mb-2">
                  Tasks API
                </h2>
                <p className="text-gray-400 mb-8">
                  Assign work to agents and track task execution in real time.
                </p>

                <Endpoint
                  method="POST"
                  path="/api/v1/tasks"
                  description="Create a new task"
                  request={
                    <CodeBlock language="json">
                      {"{\n"}
                      {"  "}
                      <span className="text-blue-400">&quot;agent_id&quot;</span>: <span className="text-green-400">&quot;agt_7xKj9mPqR2&quot;</span>,{"\n"}
                      {"  "}
                      <span className="text-blue-400">&quot;type&quot;</span>: <span className="text-green-400">&quot;process-invoice&quot;</span>,{"\n"}
                      {"  "}
                      <span className="text-blue-400">&quot;priority&quot;</span>: <span className="text-green-400">&quot;high&quot;</span>,{"\n"}
                      {"  "}
                      <span className="text-blue-400">&quot;input&quot;</span>: {"{\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;document_url&quot;</span>: <span className="text-green-400">&quot;https://storage.example.com/inv-2026.pdf&quot;</span>{"\n"}
                      {"  }\n}"}
                    </CodeBlock>
                  }
                  response={
                    <CodeBlock language="json">
                      {"{\n"}
                      {"  "}
                      <span className="text-blue-400">&quot;data&quot;</span>: {"{\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;id&quot;</span>: <span className="text-green-400">&quot;tsk_3nPmWqK8x1&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;status&quot;</span>: <span className="text-green-400">&quot;queued&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;agent_id&quot;</span>: <span className="text-green-400">&quot;agt_7xKj9mPqR2&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;estimated_ms&quot;</span>: <span className="text-yellow-300">3200</span>{"\n"}
                      {"  }\n}"}
                    </CodeBlock>
                  }
                />

                <Endpoint
                  method="GET"
                  path="/api/v1/tasks/:id"
                  description="Get task status and result"
                  response={
                    <CodeBlock language="json">
                      {"{\n"}
                      {"  "}
                      <span className="text-blue-400">&quot;data&quot;</span>: {"{\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;id&quot;</span>: <span className="text-green-400">&quot;tsk_3nPmWqK8x1&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;status&quot;</span>: <span className="text-green-400">&quot;completed&quot;</span>,{"\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;output&quot;</span>: {"{\n"}
                      {"      "}
                      <span className="text-blue-400">&quot;vendor&quot;</span>: <span className="text-green-400">&quot;Acme Corp&quot;</span>,{"\n"}
                      {"      "}
                      <span className="text-blue-400">&quot;amount&quot;</span>: <span className="text-yellow-300">12450.00</span>,{"\n"}
                      {"      "}
                      <span className="text-blue-400">&quot;currency&quot;</span>: <span className="text-green-400">&quot;USD&quot;</span>{"\n"}
                      {"    },\n"}
                      {"    "}
                      <span className="text-blue-400">&quot;duration_ms&quot;</span>: <span className="text-yellow-300">2847</span>{"\n"}
                      {"  }\n}"}
                    </CodeBlock>
                  }
                />
              </motion.div>
            </SectionWrapper>

            {/* Workflows API */}
            <SectionWrapper id="workflows-api">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-[family-name:var(--font-syne)] text-3xl font-bold mb-2">
                  Workflows API
                </h2>
                <p className="text-gray-400 mb-8">
                  Chain agents together into multi-step workflows with conditional logic.
                </p>

                <Endpoint
                  method="POST"
                  path="/api/v1/workflows"
                  description="Create a workflow"
                  request={
                    <CodeBlock language="json">
                      {"{\n"}
                      {"  "}
                      <span className="text-blue-400">&quot;name&quot;</span>: <span className="text-green-400">&quot;Invoice Pipeline&quot;</span>,{"\n"}
                      {"  "}
                      <span className="text-blue-400">&quot;steps&quot;</span>: [{"\n"}
                      {"    { "}
                      <span className="text-blue-400">&quot;agent&quot;</span>: <span className="text-green-400">&quot;agt_7xKj9mPqR2&quot;</span>, <span className="text-blue-400">&quot;action&quot;</span>: <span className="text-green-400">&quot;extract&quot;</span>{" },\n"}
                      {"    { "}
                      <span className="text-blue-400">&quot;agent&quot;</span>: <span className="text-green-400">&quot;agt_9bLw2nRsT4&quot;</span>, <span className="text-blue-400">&quot;action&quot;</span>: <span className="text-green-400">&quot;validate&quot;</span>{" },\n"}
                      {"    { "}
                      <span className="text-blue-400">&quot;agent&quot;</span>: <span className="text-green-400">&quot;agt_1cMx5pQtU6&quot;</span>, <span className="text-blue-400">&quot;action&quot;</span>: <span className="text-green-400">&quot;approve&quot;</span>{" }\n"}
                      {"  ]\n}"}
                    </CodeBlock>
                  }
                />

                <Endpoint
                  method="GET"
                  path="/api/v1/workflows/:id/runs"
                  description="List workflow runs"
                />
              </motion.div>
            </SectionWrapper>

            {/* Webhooks */}
            <SectionWrapper id="webhooks">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-[family-name:var(--font-syne)] text-3xl font-bold mb-2">
                  Webhooks
                </h2>
                <p className="text-gray-400 mb-8">
                  Receive real-time notifications when agents complete tasks,
                  encounter errors, or change status.
                </p>

                <Endpoint
                  method="POST"
                  path="/api/v1/webhooks"
                  description="Register a webhook"
                  request={
                    <CodeBlock language="json">
                      {"{\n"}
                      {"  "}
                      <span className="text-blue-400">&quot;url&quot;</span>: <span className="text-green-400">&quot;https://yourapp.com/webhooks/cogstorm&quot;</span>,{"\n"}
                      {"  "}
                      <span className="text-blue-400">&quot;events&quot;</span>: [<span className="text-green-400">&quot;task.completed&quot;</span>, <span className="text-green-400">&quot;agent.error&quot;</span>, <span className="text-green-400">&quot;agent.status_change&quot;</span>],{"\n"}
                      {"  "}
                      <span className="text-blue-400">&quot;secret&quot;</span>: <span className="text-green-400">&quot;whsec_your_signing_secret&quot;</span>{"\n}"}
                    </CodeBlock>
                  }
                />

                <div className="mt-6 p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
                  <p className="text-sm text-blue-300/80">
                    <strong>Signature verification:</strong> All webhook payloads include an{" "}
                    <code className="bg-blue-500/10 px-1 rounded">X-CogStorm-Signature</code>{" "}
                    header. Always verify signatures before processing events.
                  </p>
                </div>
              </motion.div>
            </SectionWrapper>

            {/* SDKs */}
            <SectionWrapper id="sdks">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-[family-name:var(--font-syne)] text-3xl font-bold mb-2">
                  SDKs
                </h2>
                <p className="text-gray-400 mb-8">
                  Official client libraries for your language of choice.
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    {
                      lang: "JavaScript / TypeScript",
                      install: "npm install @cogstorm/sdk",
                      color: "text-yellow-300",
                      version: "v3.2.1",
                    },
                    {
                      lang: "Python",
                      install: "pip install cogstorm",
                      color: "text-blue-400",
                      version: "v3.1.0",
                    },
                    {
                      lang: "Go",
                      install: "go get github.com/cogstorm/cogstorm-go",
                      color: "text-cyan-400",
                      version: "v2.8.0",
                    },
                    {
                      lang: "Ruby",
                      install: "gem install cogstorm",
                      color: "text-red-400",
                      version: "v2.5.2",
                    },
                  ].map((sdk) => (
                    <GlassCard key={sdk.lang} className="!p-5">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className={`font-semibold ${sdk.color}`}>
                          {sdk.lang}
                        </h4>
                        <span className="text-xs text-gray-500">
                          {sdk.version}
                        </span>
                      </div>
                      <code className="text-xs text-gray-400 bg-white/5 px-3 py-1.5 rounded-lg block">
                        {sdk.install}
                      </code>
                    </GlassCard>
                  ))}
                </div>
              </motion.div>
            </SectionWrapper>

            {/* Rate Limits */}
            <SectionWrapper id="rate-limits">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-[family-name:var(--font-syne)] text-3xl font-bold mb-2">
                  Rate Limits
                </h2>
                <p className="text-gray-400 mb-8">
                  Rate limits are applied per API key. Upgrade your plan for
                  higher throughput.
                </p>

                <div className="overflow-x-auto rounded-xl border border-white/5">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-white/[0.03] border-b border-white/5">
                        <th className="text-left px-5 py-3 text-gray-400 font-medium">
                          Tier
                        </th>
                        <th className="text-left px-5 py-3 text-gray-400 font-medium">
                          Requests / min
                        </th>
                        <th className="text-left px-5 py-3 text-gray-400 font-medium">
                          Agents
                        </th>
                        <th className="text-left px-5 py-3 text-gray-400 font-medium">
                          Concurrent Tasks
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        {
                          tier: "Free",
                          rpm: "60",
                          agents: "3",
                          concurrent: "5",
                        },
                        {
                          tier: "Pro",
                          rpm: "600",
                          agents: "25",
                          concurrent: "50",
                        },
                        {
                          tier: "Scale",
                          rpm: "6,000",
                          agents: "200",
                          concurrent: "500",
                        },
                        {
                          tier: "Enterprise",
                          rpm: "Unlimited",
                          agents: "Unlimited",
                          concurrent: "Custom",
                        },
                      ].map((row, i) => (
                        <tr
                          key={row.tier}
                          className={`border-b border-white/5 ${i % 2 === 0 ? "" : "bg-white/[0.01]"}`}
                        >
                          <td className="px-5 py-3 font-medium text-gray-200">
                            {row.tier}
                          </td>
                          <td className="px-5 py-3 text-gray-400 font-mono">
                            {row.rpm}
                          </td>
                          <td className="px-5 py-3 text-gray-400 font-mono">
                            {row.agents}
                          </td>
                          <td className="px-5 py-3 text-gray-400 font-mono">
                            {row.concurrent}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <p className="text-sm text-gray-400">
                    Exceeding rate limits returns a{" "}
                    <code className="text-red-400 bg-red-400/10 px-1.5 py-0.5 rounded">
                      429 Too Many Requests
                    </code>{" "}
                    response with a{" "}
                    <code className="text-gray-300 bg-white/5 px-1.5 py-0.5 rounded">
                      Retry-After
                    </code>{" "}
                    header.
                  </p>
                </div>
              </motion.div>
            </SectionWrapper>
          </main>
        </div>
      </div>
    </div>
  );
}
