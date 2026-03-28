#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const API_BASE = process.env.X402_API_BASE || "https://xpay-server.vercel.app";

const server = new McpServer({
  name: "demaciains-mcp",
  version: "1.0.0",
});

async function callApi(endpoint: string, body: Record<string, unknown>) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  try { return JSON.parse(text); } catch { return { raw: text, status: res.status }; }
}

// Premium ($2.44/use)
server.tool("ai_detector", "Detect AI-generated text", { text: z.string() },
  async ({ text }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/ai-detector", { text }), null, 2) }] }));
server.tool("email_verify", "Email deliverability checks", { email: z.string() },
  async ({ email }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/email-verify", { email }), null, 2) }] }));
server.tool("company_enrich", "Company firmographics", { company: z.string() },
  async ({ company }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/company-enrich", { company }), null, 2) }] }));
server.tool("web_intel", "Page analysis + SEO signals", { url: z.string() },
  async ({ url }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/web-intel", { url }), null, 2) }] }));
server.tool("plagiarism_check", "Originality scoring", { text: z.string() },
  async ({ text }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/plagiarism", { text }), null, 2) }] }));
server.tool("seo_audit", "Technical SEO analysis", { url: z.string() },
  async ({ url }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/seo-audit", { url }), null, 2) }] }));
server.tool("lead_score", "B2B lead scoring", { name: z.string(), title: z.string(), company: z.string(), email: z.string().optional() },
  async (p) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/lead-score", p), null, 2) }] }));
server.tool("social_audit", "Social profile analysis", { url: z.string() },
  async ({ url }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/social-audit", { url }), null, 2) }] }));
server.tool("tech_stack", "CMS/framework detection", { url: z.string() },
  async ({ url }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/tech-stack", { url }), null, 2) }] }));

// Standard ($1.39/use)
server.tool("market_gap", "Niche opportunities", { niche: z.string() },
  async ({ niche }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/market-gap", { niche }), null, 2) }] }));
server.tool("trends", "Growth signals", { sector: z.string() },
  async ({ sector }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/trends", { sector }), null, 2) }] }));
server.tool("competitor_gap", "Weakness analysis", { competitor: z.string() },
  async ({ competitor }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/competitor-gap", { competitor }), null, 2) }] }));
server.tool("algo_report", "Social algorithm signals", { platform: z.string() },
  async ({ platform }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/algo-report", { platform }), null, 2) }] }));
server.tool("startup_validator", "Idea scoring", { idea: z.string() },
  async ({ idea }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/startup-validator", { idea }), null, 2) }] }));
server.tool("domain_intel", "Domain brandability", { domain: z.string() },
  async ({ domain }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/domain-intel", { domain }), null, 2) }] }));
server.tool("prompt_optimize", "Prompt rewriting", { prompt: z.string() },
  async ({ prompt }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/prompt-optimize", { prompt }), null, 2) }] }));
server.tool("content_score", "Readability metrics", { text: z.string() },
  async ({ text }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/content-score", { text }), null, 2) }] }));
server.tool("price_benchmark", "SaaS pricing", { category: z.string() },
  async ({ category }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/price-benchmark", { category }), null, 2) }] }));
server.tool("name_generator", "Business name ideas", { description: z.string() },
  async ({ description }) => ({ content: [{ type: "text", text: JSON.stringify(await callApi("/api/name-generator", { description }), null, 2) }] }));

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Demaciains MCP Server running — 19 tools via x402 protocol");
}
main().catch((err) => { console.error("Fatal:", err); process.exit(1); });
