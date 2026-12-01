/**
 * SourceControl AI — Local Suggested Questions & Instant Replies
 * --------------------------------------------------------------
 * Clicking any suggested question resolves directly from this file
 * with ZERO API calls. Only custom typed questions in the input box
 * call your backend API (src/services/chatApi.js).
 */

export const CHATBOT_BRAND = {
  name: "SourceControl Assistant",
  tagline: "AI should earn your trust.",
  statusOnline: "AI Governance Guide • Online",
  statusTyping: "thinking...",
  orbGifPath: "/ai-orb.gif",
  welcomeMessage:
    "Welcome to SourceControl. We help organizations move from uncontrolled AI adoption to governed, observable, evidence-based AI usage. Select a topic below for an instant answer, or type your own question.",
  leadPromptMessage:
    "I'd love to tailor this further for your team. Could you share your name, work email, and phone number so our team can follow up with relevant SourceControl details?"
};

export const INITIAL_SUGGESTION_IDS = [
  "overview",
  "problems",
  "products",
  "capabilities"
];

export const SUGGESTED_QA_MAP = {
  overview: {
    id: "overview",
    question: "What is SourceControl AI?",
    category: "Overview",
    answer:
      'SourceControl is an enterprise AI governance and trust platform built around one philosophy: "AI should earn your trust." It helps organizations manage, monitor, evaluate, govern, and improve their AI systems—giving teams clear visibility into what AI is running, who owns it, what policies apply, and what evidence backs every decision.',
    followUps: ["problems", "principles", "products"]
  },
  problems: {
    id: "problems",
    question: "What core problems does it solve?",
    category: "Challenges",
    answer:
      "Organizations adopting AI often hit four roadblocks: Model Roulette (struggling to know which model performs best per task), Shadow AI (teams using tools without organizational visibility), Runtime Blind Spots (missing visibility into live requests and policies), and Audit Reconstruction (piecing together AI decisions from disconnected logs). SourceControl brings these into one connected view.",
    followUps: ["products", "principles", "lifecycle"]
  },
  products: {
    id: "products",
    question: "How do Canvas and AI Gateway differ?",
    category: "Products",
    answer: `SourceControl offers two complementary products:
- SourceControl Canvas (AI for People): Lets teams compare AI models, evaluate responses, and understand output quality to make informed model choices.
- SourceControl AI Gateway (AI for Systems): Acts as a governed access point for applications—controlling model access, enforcing policies, and monitoring runtime AI interactions.`,
    followUps: ["capabilities", "lifecycle", "enterprise"]
  },
  capabilities: {
    id: "capabilities",
    question: "What are the 4 platform capabilities?",
    category: "Platform",
    answer: `Four shared capabilities keep AI governance connected across SourceControl:
- Catalog — Tracks AI models, systems, applications, owners, and connections.
- Policy — Defines and enforces rules for AI access, requests, and usage.
- Evidence — Maintains connected records of evaluations, approvals, decisions, and runtime activity.
- Intelligence — Surfaces quality, risk, performance, and cost improvement opportunities.`,
    followUps: ["lifecycle", "enterprise", "products"]
  },
  principles: {
    id: "principles",
    question: "What are the core operating principles?",
    category: "Principles",
    answer: `SourceControl operates on four principles:
- Observe — Discover AI systems, applications, models, owners, and connections.
- Govern — Apply policies and rules to AI requests and access.
- Prove — Keep connected evidence of evaluations, approvals, decisions, and runtime behavior.
- Improve — Use evidence and intelligence to resolve quality, risk, and cost issues.`,
    followUps: ["lifecycle", "capabilities", "audience"]
  },
  lifecycle: {
    id: "lifecycle",
    question: "How does the AI governance lifecycle work?",
    category: "Lifecycle",
    answer: `SourceControl supports the full 7-stage AI governance lifecycle:
1. Build — Define purpose, owner, and boundaries.
2. Evaluate — Test models and versions against clear criteria.
3. Approve — Approve versions based on evidence and conditions.
4. Deploy — Release approved AI systems.
5. Observe — Monitor runtime decisions, exceptions, and costs.
6. Evidence — Maintain connected decision records.
7. Improve — Refine future systems and policies using real outcomes.`,
    followUps: ["enterprise", "products", "audience"]
  },
  enterprise: {
    id: "enterprise",
    question: "How is it built for enterprise trust?",
    category: "Enterprise",
    answer:
      "SourceControl is architected around enterprise trust requirements including identity and access management, role-based access, policy enforcement, end-to-end traceability, data controls, security and privacy, availability, deployment flexibility, and residency-aware architecture. For official documentation or specific deployment requirements, our team can share verified details directly.",
    followUps: ["audience", "products", "overview"]
  },
  audience: {
    id: "audience",
    question: "Who is SourceControl designed for?",
    category: "Audience",
    answer:
      "SourceControl is built for organizations and teams managing AI at scale—including AI engineers, software development and AI platform teams, IT administrators, security teams, compliance and governance teams, and business or technology decision-makers.",
    followUps: ["overview", "products", "enterprise"]
  }
};

export function getSuggestionsByIds(ids = INITIAL_SUGGESTION_IDS) {
  return ids.map((id) => SUGGESTED_QA_MAP[id]).filter(Boolean);
}

export function formatTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}