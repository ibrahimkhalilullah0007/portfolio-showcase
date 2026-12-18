import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { articles, type Article } from "./articles";
import { ConsentBanner } from "./components";
import type { Segment } from "./content";
import {
  ArticlePage,
  BlogIndexPage,
  CategoryPage,
  LandingPage,
  NotFoundPage,
  PillarPage,
  StartPage,
  TopicPage,
} from "./pages";
import { captureAttribution, track } from "./analytics";

gsap.registerPlugin(ScrollTrigger);

const githubUrl = "https://github.com/ibrahimkhalilullah0007";
const linkedinUrl = "https://www.linkedin.com/in/ibrahim-khalil-ullah/";
const email = "ibrahimkhalilullah9161@gmail.com";

type Lens = "all" | "seo" | "dev" | "video";

type Project = {
  name: string;
  category: string;
  lens: Exclude<Lens, "all" | "video">;
  summary: string;
  features: string[];
  proves: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    name: "AI SEO Content Assistant",
    category: "SEO and growth",
    lens: "seo",
    summary:
      "A Next.js studio that turns a topic and keyword into a structured SEO brief and draft, with five prompt templates and a streaming response view.",
    features: [
      "Five prompt templates for briefs, outlines and rewrites",
      "Streaming generation through a route handler",
      "Clearly labelled demo mode when no provider key is set",
      "Server side key handling through environment variables",
    ],
    proves:
      "Modern search thinking built as a real product, connecting content systems with the way answers are generated today.",
    stack: ["Next.js", "TypeScript", "React", "Streaming"],
    liveUrl: "https://ai-seo-content-assistant.vercel.app",
    githubUrl: "https://github.com/ibrahimkhalilullah0007/ai-seo-content-assistant",
    featured: true,
  },
  {
    name: "Outreach Tracker",
    category: "Full stack",
    lens: "dev",
    summary:
      "A complete client and server app to track SEO outreach prospects, follow up dates and replies, with account sign in, search, filters and CSV export.",
    features: [
      "Account sign in with hashed passwords and a protected workspace",
      "REST API built with Express and clear route structure",
      "MongoDB data model with owner scoped records",
      "Search, status filters, due warnings and CSV export",
    ],
    proves:
      "End to end product building, interface, API, database and deployment, shaped by real outreach workflow knowledge.",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://outreach-tracker-beige.vercel.app",
    githubUrl: "https://github.com/ibrahimkhalilullah0007/outreach-tracker",
    featured: true,
  },
  {
    name: "SEO Audit Dashboard",
    category: "SEO and growth",
    lens: "seo",
    summary:
      "An audit workspace that scores sample pages, groups issues by severity, opens issue detail and tracks keyword positions in one calm view.",
    features: [
      "Page scores with severity based issue grouping",
      "Issue detail panel with clear next actions",
      "Keyword position table with search and filters",
      "Charts drawn in code with no heavy library",
    ],
    proves: "Turning specialist SEO knowledge into a tool a marketing team can actually use every week.",
    stack: ["React", "TypeScript", "Vite"],
    liveUrl: "https://seo-audit-dashboard-eight.vercel.app",
    githubUrl: "https://github.com/ibrahimkhalilullah0007/seo-audit-dashboard",
    featured: true,
  },
  {
    name: "Meta Ads Campaign Planner",
    category: "SEO and growth",
    lens: "seo",
    summary:
      "A campaign planner with a budget calculator that estimates reach, clicks and cost per result from clear sample assumptions.",
    features: [
      "Budget calculator with transparent assumptions",
      "Create, edit and delete campaigns",
      "Status filters and summary cards",
      "Form validation with helpful empty states",
    ],
    proves: "Paid media thinking inside the build, so numbers stay honest and decisions stay clear.",
    stack: ["React", "TypeScript", "Vite"],
    liveUrl: "https://meta-ads-campaign-planner.vercel.app",
    githubUrl: "https://github.com/ibrahimkhalilullah0007/meta-ads-campaign-planner",
    featured: true,
  },
  {
    name: "Clinic Appointment Booking",
    category: "Business apps",
    lens: "dev",
    summary:
      "A Next.js booking flow for a sample clinic, with doctor search, fresh slot availability, validated forms and booking management.",
    features: [
      "Doctor pages generated ahead, booking home rendered fresh per request",
      "Availability through a route handler with clear slot states",
      "Supabase data layer with schema, row level security notes and labelled demo mode",
      "Validated booking form, confirmation and cancel action",
    ],
    proves: "Careful form design and rendering choices for a service business where trust matters.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    liveUrl: "https://clinic-appointment-booking-five.vercel.app",
    githubUrl: "https://github.com/ibrahimkhalilullah0007/clinic-appointment-booking",
  },
  {
    name: "Commerce Storefront",
    category: "Commerce",
    lens: "dev",
    summary:
      "A Next.js online shop with product pages generated ahead, search and filters, a cart, validated checkout and order confirmation.",
    features: [
      "Product pages generated at build time with hourly revalidation",
      "Search with category and price filters",
      "Cart with quantity controls and totals",
      "Checkout form with validation and a clean order summary",
    ],
    proves: "Commerce fundamentals done properly, from browsing to a confident checkout.",
    stack: ["Next.js", "TypeScript", "React"],
    liveUrl: "https://commerce-storefront-gilt.vercel.app",
    githubUrl: "https://github.com/ibrahimkhalilullah0007/commerce-storefront",
  },
  {
    name: "Task Project Board",
    category: "Productivity",
    lens: "dev",
    summary:
      "A project board with drag and drop columns, priorities, assignees, due dates and search, saved in the browser.",
    features: [
      "Drag and drop between stages",
      "Add, edit and delete tasks",
      "Priority filter with live counts",
      "Browser persistence so work survives a refresh",
    ],
    proves: "Interactive interface craft with state that stays predictable under real use.",
    stack: ["React", "TypeScript", "Vite"],
    liveUrl: "https://task-project-board-beta.vercel.app",
    githubUrl: "https://github.com/ibrahimkhalilullah0007/task-project-board",
  },
  {
    name: "Job Application Tracker",
    category: "Productivity",
    lens: "dev",
    summary:
      "A tracker for job applications with a six stage pipeline, next steps, search, filters and simple conversion statistics.",
    features: [
      "Six stage pipeline from applied to offer",
      "Next step tracking for every application",
      "Search and status filters",
      "Conversion statistics cards",
      "Supabase schema with row level security notes and labelled demo mode",
    ],
    proves: "Data modelling for a real personal workflow, with numbers that guide the next action.",
    stack: ["React", "TypeScript", "Supabase"],
    liveUrl: "https://job-application-tracker-umber-nine.vercel.app",
    githubUrl: "https://github.com/ibrahimkhalilullah0007/job-application-tracker",
  },
  {
    name: "Invoice Generator",
    category: "Business apps",
    lens: "dev",
    summary:
      "An invoice builder with line items, tax and discount maths, a document preview, a clean print view and saved invoices.",
    features: [
      "Line items with automatic totals",
      "Tax and discount calculations",
      "Document preview with print ready layout",
      "Saved invoice list in the browser",
    ],
    proves: "Business document logic with careful maths and a polished output view.",
    stack: ["React", "TypeScript", "Vite"],
    liveUrl: "https://invoice-generator-theta-rose.vercel.app",
    githubUrl: "https://github.com/ibrahimkhalilullah0007/invoice-generator",
  },
  {
    name: "Analytics Dashboard",
    category: "Data",
    lens: "seo",
    summary:
      "A website analytics view with KPI cards, line and bar and donut charts drawn in code, date ranges and a searchable top pages table.",
    features: [
      "SVG charts built with no chart library",
      "Date range selector with updated views",
      "Traffic source and device breakdown",
      "Searchable top pages table",
    ],
    proves: "Data presentation that stays readable, the same skill behind conversion tracking work.",
    stack: ["React", "TypeScript", "Vite"],
    liveUrl: "https://analytics-bay-pi.vercel.app",
    githubUrl: "https://github.com/ibrahimkhalilullah0007/analytics-dashboard",
  },
  {
    name: "URL Shortener Analytics",
    category: "Full stack",
    lens: "dev",
    summary:
      "A short link tool with custom aliases, copy buttons, click recording and per link statistics, stored in the browser for the demo.",
    features: [
      "Link validation with custom aliases",
      "Copy to clipboard with clear feedback",
      "Click counts with last clicked time",
      "Search and delete with tidy states",
    ],
    proves: "Small tool, complete thinking, validation, storage, analytics and clean feedback.",
    stack: ["React", "TypeScript", "Vite"],
    liveUrl: "https://short-links-gray.vercel.app",
    githubUrl: "https://github.com/ibrahimkhalilullah0007/url-shortener-analytics",
  },
];

const categories = ["All categories", ...Array.from(new Set(projects.map((p) => p.category)))];

const lensOptions: { id: Lens; label: string; note: string }[] = [
  { id: "all", label: "All work", note: "Every live project, featured first." },
  { id: "seo", label: "SEO and growth", note: "Tools and systems that help products get found and measured." },
  { id: "dev", label: "Development", note: "Complete products with forms, state, data and deployment." },
  {
    id: "video",
    label: "Video creative",
    note: "Client video work lives in its own section below, with samples shared on request.",
  },
];

const visibility = [
  {
    id: "seo",
    short: "SEO",
    title: "Search Engine Optimisation",
    line: "Help the right pages rank on Google when people search with intent to buy, book or learn.",
    work: [
      "Technical audits, crawl health, speed and indexation",
      "Keyword research mapped to pages and search intent",
      "On page structure, headings, internal links and schema",
      "Outreach link building with quality over volume",
    ],
    proof:
      "Senior SEO Specialist at Growthx LLC, now part time SEO Specialist at WishCare with on page and off page ownership.",
  },
  {
    id: "aio",
    short: "AIO",
    title: "AI Optimisation",
    line: "Prepare content and data so AI systems can read, trust and reuse your brand correctly.",
    work: [
      "Clean entity information, names, services and locations",
      "Structured data that machines can parse without guessing",
      "Consistent facts across site, profiles and listings",
      "Content written in clear, extractable sections",
    ],
    proof:
      "Built into every product here, from semantic headings and schema on this page to the AI SEO Content Assistant.",
  },
  {
    id: "aeo",
    short: "AEO",
    title: "Answer Engine Optimisation",
    line: "Win the direct answer when a person asks a question and expects one clear response.",
    work: [
      "Question research from real customer language",
      "Short direct answers first, depth right after",
      "FAQ structure that earns featured answer placement",
      "Topic clusters that cover a subject completely",
    ],
    proof: "HubSpot AEO certified, with answer first content systems used in client and product work.",
  },
  {
    id: "geo",
    short: "GEO",
    title: "Generative Engine Optimisation",
    line: "Earn citations inside generated answers, where the shortlist is written before the click.",
    work: [
      "Original, specific content worth citing",
      "Clear authorship, dates and credibility signals",
      "Comparisons and evidence that models can quote",
      "Brand mentions across trusted, relevant sources",
    ],
    proof: "Applied through outreach experience since 2020 and content systems designed for citation, not only clicks.",
  },
];

const journey = [
  {
    title: "Awareness",
    intentType: "Informational intent",
    intent: "Informational intent. The customer has a problem and searches for answers, not brands yet.",
    content: "Guides, explainers and answer first articles that name the problem clearly.",
    action:
      "SEO earns the ranking, AEO wins the direct answer, and GEO earns the citation inside generated answers, so the brand is present at the first question.",
  },
  {
    title: "Consideration",
    intentType: "Commercial intent",
    intent: "Commercial investigation intent. The customer compares options, prices and proof.",
    content: "Comparison pages, service pages, case style proof and clear topic clusters.",
    action:
      "Topic clusters cover the subject completely, AIO keeps facts consistent for AI systems, and outreach builds the authority signals that move a brand onto the shortlist.",
  },
  {
    title: "Decision",
    intentType: "Transactional intent",
    intent: "Transactional intent. The customer is ready to buy, book or contact, and wants the fastest safe route.",
    content: "Product and booking pages with clear pricing, trust signals and one main action.",
    action:
      "Technical SEO keeps pages fast and indexable, schema clarifies offers, and conversion tracking measures the delivered result, not only the click.",
  },
  {
    title: "Retention",
    intentType: "Navigational intent",
    intent: "Navigational and loyalty intent. The customer returns, searches the brand by name and recommends it.",
    content: "Help content, updates, reviews and community proof that reward returning visitors.",
    action:
      "Consistent entity information, fresh content and honest reporting keep the brand citable, findable and trusted after the first sale.",
  },
];

const eeat = [
  {
    letter: "E",
    title: "Experience",
    line: "Real work, done first hand, over real years.",
    proof:
      "Field experience since September 2020: Giant Marketer outreach 2020 to 2021, Prayers Connect full stack work 2024 to 2025, Growthx LLC Senior SEO Specialist March to August 2025, WishCare part time SEO Specialist 2026 to present.",
  },
  {
    letter: "E",
    title: "Expertise",
    line: "Skill you can inspect, not only claim.",
    proof:
      "Eleven live projects with public code, including the AI SEO Content Assistant, plus certificates in Google Analytics, Google Ads Search and HubSpot AEO, Content Marketing and Social Media.",
  },
  {
    letter: "A",
    title: "Authoritativeness",
    line: "Other trusted places point to the same person.",
    proof:
      "Outreach and link building practice since 2020, with consistent LinkedIn, GitHub and portfolio profiles carrying the same name, role and proof.",
  },
  {
    letter: "T",
    title: "Trustworthiness",
    line: "Honest labels, real contact, no invented numbers.",
    proof:
      "Sample data labelled as sample on every project, role dates in the open, a real email address, and no invented metrics, testimonials or client results anywhere on this site.",
  },
];

const topicClusters = [
  {
    title: "Full stack development proof",
    intent: "Employers checking whether he can build complete products.",
    href: "#projects",
    linkLabel: "Open the project proof",
  },
  {
    title: "AI and LLM work",
    intent: "Teams hiring for AI product features who want proof, not buzzwords.",
    href: "#projects",
    linkLabel: "See the AI SEO Content Assistant",
  },
  {
    title: "SEO and growth expertise",
    intent: "Marketing leads checking whether the growth claims have substance.",
    href: "#marketing",
    linkLabel: "Read the marketing case studies",
  },
  {
    title: "Experience and credibility",
    intent: "Anyone verifying the person behind the projects.",
    href: "#experience",
    linkLabel: "Check dates and roles",
  },
  {
    title: "Contact and conversion",
    intent: "A convinced visitor who wants the fastest route to talk.",
    href: "#contact",
    linkLabel: "Go to contact",
  },
];

const skillGroups = [
  {
    title: "Search and growth",
    note: "The full visibility stack, from Google rankings to generated answers.",
    skills: ["SEO", "AIO", "AEO", "GEO", "Outreach", "Meta Ads", "Google Ads", "Conversion tracking", "Analytics"],
  },
  {
    title: "Frontend",
    note: "Interfaces that feel fast, clear and trustworthy on every screen size.",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Responsive design", "Form validation", "Accessibility"],
  },
  {
    title: "Backend",
    note: "APIs and data models that stay simple to read and safe to change.",
    skills: ["Node.js", "Express", "MongoDB", "REST APIs", "Authentication flows", "Data modelling"],
  },
  {
    title: "Creative and craft",
    note: "Video ad creative and clean delivery when the product needs a story.",
    skills: ["Meta video ads", "Bengali storytelling", "Sound design", "Adobe Premiere Pro", "Git", "GitHub", "Vercel"],
  },
];

const certificates = [
  "Google Analytics",
  "Google Ads Search",
  "HubSpot AEO",
  "HubSpot Content Marketing",
  "HubSpot Social Media",
  "Canva Graphic Design",
  "Google Vids Video Editing",
  "Simplilearn Digital Marketing 101",
];

const timeline = [
  {
    period: "2026 to present",
    role: "SEO Specialist, part time",
    place: "WishCare",
    detail:
      "Meta Ads and Google Ads with on page and off page SEO, plus conversion tracking that treats a delivered order as the qualified result.",
  },
  {
    period: "March 2025 to August 2025",
    role: "Senior SEO Specialist",
    place: "Growthx LLC",
    detail: "Senior level SEO work across audits, content direction and outreach, with reporting a client can act on.",
  },
  {
    period: "January 2024 to February 2025",
    role: "Software Engineer Intern, full stack",
    place: "Prayers Connect, New York remote",
    detail:
      "Full stack product work with a remote team, React and TypeScript on the front, Node.js services behind it.",
  },
  {
    period: "September 2020 to August 2021",
    role: "Outreach Specialist",
    place: "Giant Marketer, Cumilla",
    detail:
      "Outreach campaigns and link building, the start of field experience that now shapes every product decision.",
  },
  {
    period: "2020",
    role: "B.Sc. Computer Science and Engineering",
    place: "Britannia University",
    detail: "A computer science foundation under the marketing years, now back at the centre of the work.",
  },
];

const intentPaths = [
  {
    intent: "Informational intent",
    title: "Learn first",
    who: "For marketing teams and founders who want to understand how search visibility works now, before they hire anyone.",
    links: [
      ["#research", "Read the December 2026 research"],
      ["#visibility", "See SEO, AIO, AEO and GEO explained"],
      ["#journey", "Walk the customer journey by intent"],
    ],
  },
  {
    intent: "Navigational intent",
    title: "Verify the person",
    who: "For hiring managers checking whether Ibrahim Khalil Ullah can build, rank and report, with proof they can open.",
    links: [
      ["#projects", "Open the eleven live projects"],
      ["#experience", "Check dated roles since 2020"],
      ["#skills", "Review skills and certificates"],
    ],
  },
  {
    intent: "Transactional intent",
    title: "Start the work",
    who: "For founders and teams ready to talk about a role, a product or a growth problem that needs an owner.",
    links: [
      ["#marketing", "Inspect the marketing case studies"],
      ["#video", "See the video creative craft"],
      ["#contact", "Contact Ibrahim Khalil Ullah"],
    ],
  },
];

const faqs = [
  {
    question: "Who is Ibrahim Khalil Ullah?",
    answer:
      "Ibrahim Khalil Ullah is a full stack engineer and SEO specialist based in Cumilla, Bangladesh. He builds complete web products with Next.js, TypeScript, React, Node.js and MongoDB, and he helps those products get found across SEO, AIO, AEO, GEO and Meta Ads.",
  },
  {
    question: "Where is Ibrahim Khalil Ullah based, and who does he work with?",
    answer:
      "He is based in Bangladesh and works remotely with clients and teams across 26 countries, including the US and Canada. He currently works part time as an SEO Specialist at WishCare.",
  },
  {
    question: "What services does Ibrahim Khalil Ullah offer?",
    answer:
      "Full stack web development, technical SEO, AIO, AEO and GEO, outreach link building, Meta Ads and Google Ads, and Bengali video ad creative for healthcare brands. Every claim on this page links to live projects, public code or dated roles.",
  },
  {
    question: "What proof can a hiring manager inspect?",
    answer:
      "Eleven live projects with public code on GitHub, three research articles from December 2026, eight certificates, and a dated experience timeline from September 2020 to the present. Sample data is labelled as sample, and no client results are claimed.",
  },
  {
    question: "How fast does Ibrahim Khalil Ullah reply?",
    answer:
      "Available 24/7, I reply to messages quickly, at any time. The fastest route is email at ibrahimkhalilullah9161@gmail.com or a message on LinkedIn.",
  },
];

const videoCraft = [
  {
    step: "The hook",
    time: "First 3 seconds",
    detail: "One emotional line and one clear face of the problem, so the right viewer stops scrolling.",
  },
  {
    step: "The story",
    time: "Middle",
    detail: "Bengali storytelling with a patient journey people recognise, told with care and respect.",
  },
  {
    step: "The sound",
    time: "Every scene",
    detail: "Scene by scene sound design, voice, music and silence placed where the feeling needs them.",
  },
  {
    step: "The end card",
    time: "Final seconds",
    detail: "Name, place and one clear next step, held long enough to read and remember.",
  },
];

const caseStudies = [
  {
    id: "wishcare",
    tab: "WishCare",
    title: "SEO with Meta Ads and Google Ads at WishCare",
    role: "Part time SEO Specialist, 2026 to present",
    goal: "Grow qualified demand for a health care brand, where a delivered order is the result that counts, not a click on its own.",
    process: [
      "Audit the site for crawl health, indexation, speed and page structure, then fix the issues that block ranking.",
      "Map keyword research to pages by search intent, so informational, comparison and buying pages each have a clear job.",
      "Improve on page content with answer first sections, clear headings and internal links that form topic clusters.",
      "Build off page authority through outreach and honest mentions, with quality placed before volume.",
      "Run Meta Ads and Google Ads with creative and landing pages that match the promise in the ad.",
      "Review search, ads and delivered order signals together each week, then move budget and effort toward what the evidence supports.",
    ],
    deliverables: [
      "Technical audit with prioritised fixes",
      "Keyword and topic cluster map",
      "On page content improvements",
      "Outreach and authority building",
      "Meta Ads and Google Ads campaigns",
      "Weekly reporting a manager can act on",
    ],
    tools: ["Google Analytics", "Search Console", "Meta Ads Manager", "Google Ads", "Keyword research tools"],
    metrics: [
      "Organic sessions and engaged sessions",
      "Impressions, clicks and average position by query",
      "Cost per result and frequency in Ads Manager",
      "Delivered orders, cancellations and repeat purchase",
      "Branded search demand over time",
    ],
    visual: "traffic",
    visualTitle: "Search and ads reporting view",
  },
  {
    id: "growthx",
    tab: "Growthx LLC",
    title: "Senior SEO and outreach at Growthx LLC",
    role: "Senior SEO Specialist, March 2025 to August 2025",
    goal: "Give client sites a search presence that compounds, built on technical health, useful content and authority that other sites choose to cite.",
    process: [
      "Start with a full audit: crawling, indexing, rendering, internal links and page experience.",
      "Group keywords into topic clusters with one strong pillar page and supporting pages for follow up questions.",
      "Direct content toward original, specific answers with named authorship and clear evidence, the EEAT signals answer systems reward.",
      "Run outreach to relevant publishers and communities, earning mentions through useful assets rather than paid placement.",
      "Track rankings, clicks and conversions by cluster, then refresh pages where intent or competition has moved.",
    ],
    deliverables: [
      "Technical SEO audits and fix plans",
      "Content direction and cluster briefs",
      "Outreach campaigns and link earning",
      "Internal linking structure",
      "Client reporting with next actions",
    ],
    tools: ["Search Console", "Google Analytics", "Site audit tools", "Outreach tracking", "Spreadsheet reporting"],
    metrics: [
      "Keyword visibility by topic cluster",
      "Organic clicks and click through rate",
      "Referring domains and mention quality",
      "Indexed pages and crawl errors",
      "Conversions from organic landing pages",
    ],
    visual: "authority",
    visualTitle: "Authority and visibility reporting view",
  },
  {
    id: "healthcare-video",
    tab: "Healthcare video",
    title: "Meta video ad creative for healthcare clinics",
    role: "Client creative work, Bengali storytelling ads",
    goal: "Help local healthcare clinics earn trust and enquiries from vertical video, with respectful stories that the right viewer recognises.",
    process: [
      "Find the patient moment first: the worry, the hope and the question asked in private.",
      "Write a hook for the first 3 seconds that names the feeling fast, in picture, voice and on screen text.",
      "Tell the story in Bengali with calm scenes, honest emotion and no medical promises that cannot be supported.",
      "Design sound scene by scene, voice, music and silence placed where the feeling needs them.",
      "Close with an end card carrying the name, the place and one clear next step, held long enough to remember.",
      "Test hooks and concepts in batches, read hold, comments and message quality, then refresh the idea before fatigue grows.",
    ],
    deliverables: [
      "Hook concepts and scripts",
      "Vertical video ad creative",
      "Scene by scene sound design",
      "End cards with a clear next step",
      "Creative testing log and refresh plan",
    ],
    tools: ["Meta Ads Manager", "Adobe Premiere Pro", "Sound design tools", "Creative testing log"],
    metrics: [
      "Hold through the opening seconds",
      "Link clicks and cost per result",
      "Comment and message quality",
      "Qualified enquiries and appointments kept",
      "Frequency and creative fatigue signals",
    ],
    visual: "creative",
    visualTitle: "Creative testing reporting view",
  },
];

function renderInline(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (match) {
      return (
        <a key={index} href={match[2]} target="_blank" rel="noreferrer">
          {match[1]}
        </a>
      );
    }
    return <span key={index}>{part.replace(/\*/g, "")}</span>;
  });
}

function ArticleBody({ body }: { body: string }) {
  const blocks = body
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(
      (block) =>
        block !== "" && !block.startsWith("# ") && !block.startsWith("Tags:") && !block.startsWith("Reading time:"),
    );
  return (
    <div className="articleBody">
      {blocks.map((block, index) => {
        if (block.startsWith("## ")) {
          return <h3 key={index}>{block.slice(3)}</h3>;
        }
        const lines = block.split("\n").map((line) => line.trim());
        if (lines.every((line) => /^\d+\.\s/.test(line))) {
          return (
            <ol key={index}>
              {lines.map((line) => (
                <li key={line}>{renderInline(line.replace(/^\d+\.\s/, ""))}</li>
              ))}
            </ol>
          );
        }
        return <p key={index}>{renderInline(lines.join(" "))}</p>;
      })}
    </div>
  );
}

function IllustrativeDashboard({ kind, title }: { kind: string; title: string }) {
  return (
    <figure className="dashboardVisual" aria-label={title + ". Illustrative sample view, not client data."}>
      <div className="dashboardTop">
        <span className="dashboardName" aria-hidden="true">
          Client name hidden
        </span>
        <span className="dashboardBadge">Sample view</span>
      </div>
      {kind === "traffic" ? (
        <svg viewBox="0 0 320 150" role="img" aria-label="Illustrative line chart with no client values">
          <path d="M12 128 H308" className="chartAxis" />
          <path d="M12 128 V14" className="chartAxis" />
          <path d="M18 116 C70 108 96 84 140 82 C184 80 210 52 252 44 L302 26" className="chartLine" />
          <path d="M18 124 C80 120 130 104 180 96 C230 88 268 72 302 60" className="chartLine soft" />
          <circle cx="252" cy="44" r="5" className="chartDot" />
          <circle cx="302" cy="26" r="5" className="chartDot" />
        </svg>
      ) : kind === "authority" ? (
        <svg viewBox="0 0 320 150" role="img" aria-label="Illustrative bar chart with no client values">
          <path d="M12 128 H308" className="chartAxis" />
          {[34, 52, 44, 70, 62, 88, 104].map((height, index) => (
            <rect
              key={index}
              x={30 + index * 40}
              y={128 - height}
              width="22"
              height={height}
              rx="5"
              className={index % 2 === 0 ? "chartBar" : "chartBar soft"}
            />
          ))}
        </svg>
      ) : (
        <svg viewBox="0 0 320 150" role="img" aria-label="Illustrative creative testing funnel with no client values">
          <path d="M40 24 H280 L226 66 H94 Z" className="chartFunnel top" />
          <path d="M94 74 H226 L196 110 H124 Z" className="chartFunnel mid" />
          <path d="M124 118 H196 L182 140 H138 Z" className="chartFunnel low" />
        </svg>
      )}
      <div className="dashboardChips" aria-hidden="true">
        <span>Reach</span>
        <span>Engagement</span>
        <span>Qualified result</span>
      </div>
      <figcaption>
        <strong>Illustrative sample view. Not client data.</strong> Company names are blurred by design and no client
        numbers are shown. The real proof is the process, the deliverables and the metrics watched.
      </figcaption>
    </figure>
  );
}

function HomePage() {
  const [lens, setLens] = useState<Lens>("all");
  const [category, setCategory] = useState("All categories");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [journeyStep, setJourneyStep] = useState(0);
  const [visibilityTab, setVisibilityTab] = useState("seo");
  const [skillTab, setSkillTab] = useState(0);
  const [caseTab, setCaseTab] = useState(0);
  const [openArticle, setOpenArticle] = useState<Article | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const articleModalRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const shown = useMemo(() => {
    const query = search.trim().toLowerCase();
    return [...projects]
      .sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false))
      .filter((p) => {
        const inLens = lens === "all" || p.lens === lens;
        const inCategory = category === "All categories" || p.category === category;
        const inSearch =
          query === "" ||
          p.name.toLowerCase().includes(query) ||
          p.summary.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.stack.join(" ").toLowerCase().includes(query);
        return inLens && inCategory && inSearch;
      });
  }, [lens, category, search]);

  const activeVisibility = visibility.find((item) => item.id === visibilityTab) ?? visibility[0];
  const activeLens = lensOptions.find((item) => item.id === lens) ?? lensOptions[0];

  useEffect(() => {
    captureAttribution();
    track("page_view", { segment: "home" });
  }, []);

  useEffect(() => {
    const ids = [
      "paths",
      "journey",
      "visibility",
      "marketing",
      "research",
      "projects",
      "video",
      "experience",
      "skills",
      "faq",
      "contact",
    ];
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (typeof IntersectionObserver === "undefined" || sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" && openArticle !== null) {
        setOpenArticle(null);
        window.setTimeout(() => lastFocusedRef.current?.focus(), 0);
        return;
      }
      if (event.key === "Escape" && selected !== null) {
        setSelected(null);
        window.setTimeout(() => lastFocusedRef.current?.focus(), 0);
        return;
      }
      const target = event.target as HTMLElement | null;
      const typing =
        target !== null &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);
      if (typing || selected !== null || openArticle !== null || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "/") {
        event.preventDefault();
        document.getElementById("projectSearch")?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, openArticle]);

  useEffect(() => {
    if (selected === null) return;
    const modal = modalRef.current;
    modal?.querySelector<HTMLElement>(".modalClose")?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Tab" || modal === null) return;
      const focusable = Array.from(modal.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")).filter(
        (el) => el.offsetParent !== null,
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  useEffect(() => {
    if (openArticle === null) return;
    const modal = articleModalRef.current;
    modal?.querySelector<HTMLElement>(".modalClose")?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Tab" || modal === null) return;
      const focusable = Array.from(modal.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")).filter(
        (el) => el.offsetParent !== null,
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openArticle]);

  useEffect(() => {
    const items = Array.from(document.querySelectorAll(".revealTarget"));
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("inView");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [shown, lens, caseTab]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTimeline
        .from(".heroText > *", { y: 34, autoAlpha: 0, duration: 0.9, stagger: 0.11 })
        .from(".portraitFrame", { y: 44, autoAlpha: 0, scale: 0.97, duration: 1.05, ease: "power3.out" }, "-=0.65")
        .from(".availabilityChip, .heroChips span", { y: 18, autoAlpha: 0, duration: 0.6, stagger: 0.09 }, "-=0.55")
        .from(".scrollCue", { autoAlpha: 0, duration: 0.6 }, "-=0.3");

      gsap.to(".heroAura", { rotate: 360, duration: 90, repeat: -1, ease: "none" });
      gsap.to(".phoneFrame", {
        y: -10,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.45,
        scrollTrigger: { trigger: ".phoneFrames", start: "top 85%" },
      });
      gsap.utils.toArray<HTMLElement>(".section h2").forEach((heading) => {
        gsap.from(heading, {
          y: 30,
          autoAlpha: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: heading, start: "top 88%" },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(".journeyCard", { y: 22, autoAlpha: 0.35 }, { y: 0, autoAlpha: 1, duration: 0.55, ease: "power3.out" });
    gsap.fromTo(".journeyStep.active .journeyDot", { scale: 1.35 }, { scale: 1, duration: 0.5, ease: "back.out(2.2)" });
  }, [journeyStep]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      ".visibilityCard",
      { y: 20, autoAlpha: 0.3 },
      { y: 0, autoAlpha: 1, duration: 0.55, ease: "power3.out" },
    );
  }, [visibilityTab]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(".skillPanel", { y: 16, autoAlpha: 0.35 }, { y: 0, autoAlpha: 1, duration: 0.5, ease: "power3.out" });
  }, [skillTab]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(".casePanel", { y: 20, autoAlpha: 0.3 }, { y: 0, autoAlpha: 1, duration: 0.55, ease: "power3.out" });
    gsap.fromTo(
      ".dashboardVisual svg",
      { scale: 0.98, autoAlpha: 0.4 },
      { scale: 1, autoAlpha: 1, duration: 0.7, ease: "power3.out" },
    );
  }, [caseTab]);

  const tiltPortrait = (event: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame = portraitRef.current;
    if (frame === null) return;
    const rect = frame.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    gsap.to(frame, { rotateY: x * 7, rotateX: y * -7, transformPerspective: 900, duration: 0.5, ease: "power2.out" });
  };

  const resetPortrait = () => {
    if (portraitRef.current === null) return;
    gsap.to(portraitRef.current, { rotateY: 0, rotateX: 0, duration: 0.7, ease: "power3.out" });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  };

  const openDetails = (project: Project, trigger: HTMLElement) => {
    lastFocusedRef.current = trigger;
    setSelected(project);
  };

  const closeArticleReader = () => {
    setOpenArticle(null);
    window.setTimeout(() => lastFocusedRef.current?.focus(), 0);
  };

  const closeDetails = () => {
    setSelected(null);
    window.setTimeout(() => lastFocusedRef.current?.focus(), 0);
  };

  const clearFilters = () => {
    setLens("all");
    setCategory("All categories");
    setSearch("");
  };

  const filtersActive = lens !== "all" || category !== "All categories" || search.trim() !== "";

  const navItems: [string, string][] = [
    ["paths", "Paths"],
    ["visibility", "Visibility"],
    ["marketing", "Marketing"],
    ["research", "Research"],
    ["projects", "Projects"],
    ["video", "Video"],
    ["experience", "Experience"],
  ];

  return (
    <div className="page">
      <a className="skipLink" href="#projects">
        Skip to projects
      </a>
      <div className="scrollProgress" aria-hidden="true">
        <span style={{ width: scrollProgress + "%" }} />
      </div>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Ibrahim Khalil Ullah, back to top">
          <span className="brandMark" aria-hidden="true">
            IK
          </span>
          <span className="brandName">Ibrahim Khalil Ullah</span>
        </a>
        <div className="navLinks">
          {navItems.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              className={activeSection === id ? "active" : ""}
              aria-current={activeSection === id ? "true" : undefined}
            >
              {label}
            </a>
          ))}
          <a href="/blog">Blog</a>
          <a className="navCta" href="/start">
            Start a project
          </a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="heroAura" aria-hidden="true" />
        <div className="heroInner">
          <div className="heroText">
            <p className="eyebrowGold">Full Stack Engineer and SEO Specialist</p>
            <h1>
              Ibrahim
              <span>Khalil Ullah</span>
            </h1>
            <p className="heroPromise">I build complete products, then help them get found.</p>
            <p className="heroIntro">
              I am a full stack engineer who builds complete products with Next.js, TypeScript, React, Node.js and
              MongoDB, proven in full stack work with Prayers Connect, a New York team, and in 11 live projects with
              public code. I am also an SEO specialist across SEO, AIO, AEO, GEO and Meta Ads, so the products I build
              also get found.
            </p>
            <p className="heroCurrent">
              Currently part time SEO Specialist at WishCare. Based in Bangladesh, working remotely with clients and
              teams across 26 countries, including the US and Canada. Field experience since September 2020.
            </p>
            <div className="heroActions">
              <a className="primaryButton" href="#projects">
                View 11 live projects
              </a>
              <a className="quietButton" href="/start">
                Start a project
              </a>
            </div>
            <dl className="heroStats" aria-label="Proof points">
              <div>
                <dt>11</dt>
                <dd>live projects with code</dd>
              </div>
              <div>
                <dt>5+ years</dt>
                <dd>in SEO, outreach and digital marketing</dd>
              </div>
              <div>
                <dt>26 countries</dt>
                <dd>clients and teams, including the US and Canada</dd>
              </div>
            </dl>
          </div>
          <div className="heroPortrait">
            <div className="portraitFrame" ref={portraitRef} onMouseMove={tiltPortrait} onMouseLeave={resetPortrait}>
              <img
                src="/avatar.jpg"
                alt="Portrait of Ibrahim Khalil Ullah, full stack engineer and SEO specialist"
                width="560"
                height="560"
                loading="eager"
                decoding="async"
              />
              <p className="portraitCaption">Calm confidence, clear proof, fast replies.</p>
            </div>
            <p className="availabilityChip">
              <span className="pulse" aria-hidden="true" />
              Available 24/7, I reply to messages quickly, at any time.
            </p>
            <div className="heroChips" aria-label="Core strengths">
              <span>Full stack engineer · Next.js · TypeScript</span>
              <span>SEO · AIO · AEO · GEO</span>
              <span>Meta ads video creative</span>
            </div>
          </div>
        </div>
        <a className="scrollCue" href="#paths">
          <span aria-hidden="true">↓</span> Choose your path
        </a>
      </header>

      <main>
        <section id="paths" className="section lightSection" aria-labelledby="pathsTitle">
          <div className="sectionInner">
            <p className="eyebrow">Intent wise navigation</p>
            <h2 id="pathsTitle">Find the right proof for your intent</h2>
            <p className="sectionLead">
              Every visitor arrives with an intent. Some want to learn, some want to verify a person, and some are ready
              to start. This page is organised the same way I organise SEO work for clients, so hiring managers,
              founders and marketing teams each reach the right evidence in one tap.
            </p>
            <div className="intentGrid">
              {intentPaths.map((path, index) => (
                <article key={path.intent} className="intentCard revealTarget">
                  <p className="intentStep" aria-hidden="true">
                    {index + 1}
                  </p>
                  <p className="cardCategory">{path.intent}</p>
                  <h3>{path.title}</h3>
                  <p>{path.who}</p>
                  <ul className="intentLinks">
                    {path.links.map(([href, label]) => (
                      <li key={href}>
                        <a href={href}>{label}</a>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="intentFlow">
              The content journey follows the same order: informational research builds trust, navigational proof
              verifies the person, and transactional contact turns a convinced visitor into a conversation.
            </p>
          </div>
        </section>

        <section id="journey" className="section creamSection" aria-labelledby="journeyTitle">
          <div className="sectionInner">
            <p className="eyebrow">Customer journey</p>
            <h2 id="journeyTitle">The SEO customer journey, stage by stage</h2>
            <p className="sectionLead">
              A customer does not arrive ready to buy. They move through awareness, consideration, decision and
              retention, and the search intent changes at every stage. Tap each stage to see the intent, the content
              that answers it, and what I do across SEO, AIO, AEO and GEO.
            </p>
            <div className="journeyTrack" role="tablist" aria-label="SEO customer journey stages">
              <span className="journeyLine" aria-hidden="true">
                <span style={{ width: (journeyStep / (journey.length - 1)) * 100 + "%" }} />
              </span>
              {journey.map((step, index) => (
                <button
                  key={step.title}
                  type="button"
                  role="tab"
                  aria-selected={journeyStep === index}
                  className={journeyStep === index ? "journeyStep active" : "journeyStep"}
                  onClick={() => setJourneyStep(index)}
                >
                  <span className="journeyDot" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="journeyLabel">{step.title}</span>
                </button>
              ))}
            </div>
            <article className="journeyCard revealTarget" aria-live="polite">
              <p className="journeyCount">
                Stage {journeyStep + 1} of {journey.length} · {journey[journeyStep].intentType}
              </p>
              <h3>{journey[journeyStep].title}</h3>
              <p>
                <strong>Search intent.</strong> {journey[journeyStep].intent}
              </p>
              <p>
                <strong>Content that answers it.</strong> {journey[journeyStep].content}
              </p>
              <p>
                <strong>What I do.</strong> {journey[journeyStep].action}
              </p>
              <div className="journeyNav">
                <button
                  type="button"
                  className="quietButton dark"
                  disabled={journeyStep === 0}
                  onClick={() => setJourneyStep((value) => Math.max(0, value - 1))}
                >
                  Previous stage
                </button>
                {journeyStep < journey.length - 1 ? (
                  <button
                    type="button"
                    className="primaryButton small"
                    onClick={() => setJourneyStep((value) => Math.min(journey.length - 1, value + 1))}
                  >
                    Next stage
                  </button>
                ) : (
                  <a className="primaryButton small" href="#contact">
                    Go to contact
                  </a>
                )}
              </div>
            </article>
          </div>
        </section>

        <section id="visibility" className="section darkSection" aria-labelledby="visibilityTitle">
          <div className="sectionInner">
            <p className="eyebrowGold">Search visibility</p>
            <h2 id="visibilityTitle">SEO, AIO, AEO and GEO, one calm system</h2>
            <p className="sectionLead light">
              People no longer search in one place. They Google, they ask, and they read generated answers. I work
              across all four so your brand is present wherever the decision starts. Choose one to see how.
            </p>
            <div className="visibilityTabs" role="tablist" aria-label="Search visibility disciplines">
              {visibility.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={visibilityTab === item.id}
                  className={visibilityTab === item.id ? "visibilityTab active" : "visibilityTab"}
                  onClick={() => setVisibilityTab(item.id)}
                >
                  <strong>{item.short}</strong>
                  <span>{item.title}</span>
                </button>
              ))}
            </div>
            <article className="visibilityCard" aria-live="polite">
              <div>
                <p className="visibilityShort" aria-hidden="true">
                  {activeVisibility.short}
                </p>
                <h3>{activeVisibility.title}</h3>
                <p className="visibilityLine">{activeVisibility.line}</p>
                <p className="visibilityProof">
                  <strong>Proof.</strong> {activeVisibility.proof}
                </p>
              </div>
              <div>
                <h4>How I work it</h4>
                <ul className="checkList">
                  {activeVisibility.work.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a className="textLink" href="#projects">
                  See the tools behind this work
                </a>
              </div>
            </article>
            <div className="visibilityStrip" aria-label="All four disciplines together">
              {visibility.map((item) => (
                <span key={item.id}>
                  <strong>{item.short}</strong> {item.line}
                </span>
              ))}
            </div>

            <div className="eeatBlock">
              <p className="eyebrowGold">EEAT</p>
              <h3 className="eeatTitle">Experience, Expertise, Authoritativeness, Trustworthiness</h3>
              <p className="sectionLead light">
                Google and AI answer systems must decide whether content can be trusted before they rank it or quote it.
                EEAT is how they judge: experience, expertise, authoritativeness and trustworthiness. Below is each
                signal in plain words, with checkable proof for every one.
              </p>
              <div className="eeatGrid">
                {eeat.map((item) => (
                  <article key={item.title} className="eeatCard revealTarget">
                    <span className="eeatLetter" aria-hidden="true">
                      {item.letter}
                    </span>
                    <h4>{item.title}</h4>
                    <p className="eeatLine">{item.line}</p>
                    <p className="eeatProof">{item.proof}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="clusterBlock">
              <p className="eyebrowGold">Topic clusters</p>
              <h3 className="eeatTitle">This site is built as five topic clusters</h3>
              <p className="sectionLead light">
                This site is organised the way I organise SEO work for clients: one pillar topic, supporting sections
                around it, and links between them. Visitors and search engines can both follow the whole subject without
                getting lost. Each cluster below names who it serves and where it leads.
              </p>
              <div className="clusterGrid">
                {topicClusters.map((cluster, index) => (
                  <article key={cluster.title} className="clusterCard revealTarget">
                    <span className="clusterNumber" aria-hidden="true">
                      {index + 1}
                    </span>
                    <h4>{cluster.title}</h4>
                    <p>{cluster.intent}</p>
                    <a className="textLink" href={cluster.href}>
                      {cluster.linkLabel}
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="marketing" className="section lightSection" aria-labelledby="marketingTitle">
          <div className="sectionInner">
            <p className="eyebrow">Digital marketing showcase</p>
            <h2 id="marketingTitle">Marketing proof you can inspect, without invented numbers</h2>
            <p className="sectionLead">
              Three anonymised case studies from real roles. Each one shows the goal, the process step by step, the
              deliverables, the tools and the metrics watched in Google Analytics, Search Console and Ads Manager. The
              work behind these studies spans clients and teams across 26 countries, including the US and Canada.
              Company names in the visuals are blurred by design, and every visual is labelled as an illustrative sample
              view, not client data. That honesty is the trust signal.
            </p>
            <div className="caseTabs" role="tablist" aria-label="Digital marketing case studies">
              {caseStudies.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={caseTab === index}
                  className={caseTab === index ? "caseTab active" : "caseTab"}
                  onClick={() => setCaseTab(index)}
                >
                  {item.tab}
                </button>
              ))}
            </div>
            <article className="casePanel" aria-live="polite">
              <div className="caseMain">
                <p className="cardCategory">{caseStudies[caseTab].role}</p>
                <h3>{caseStudies[caseTab].title}</h3>
                <p className="caseGoal">
                  <strong>The goal.</strong> {caseStudies[caseTab].goal}
                </p>
                <h4>Process, step by step</h4>
                <ol className="caseSteps">
                  {caseStudies[caseTab].process.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
              <div className="caseSide">
                <IllustrativeDashboard kind={caseStudies[caseTab].visual} title={caseStudies[caseTab].visualTitle} />
                <h4>Deliverables</h4>
                <ul className="checkList dark">
                  {caseStudies[caseTab].deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <h4>Tools used</h4>
                <div className="tags">
                  {caseStudies[caseTab].tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
                <h4>Metrics watched</h4>
                <ul className="metricList">
                  {caseStudies[caseTab].metrics.map((metric) => (
                    <li key={metric}>{metric}</li>
                  ))}
                </ul>
              </div>
            </article>
            <p className="caseNote">
              No traffic numbers, growth percentages, revenue or return figures are claimed here, because those belong
              to the employers and clients. Ask in an interview and the method, the reporting rhythm and the decision
              rules can be walked through in detail.
            </p>
          </div>
        </section>

        <section id="research" className="section creamSection" aria-labelledby="researchTitle">
          <div className="sectionInner">
            <p className="eyebrow">Research and writing</p>
            <h2 id="researchTitle">Market research, written from the work</h2>
            <p className="sectionLead">
              Three research style articles by Ibrahim Khalil Ullah from December 2026 on where search and paid social
              are rising, where they are falling, and where the work moves next. Evidence is cited, outlook is labelled,
              and each article reads in full right here and on Medium, written for marketing teams and founders planning
              2027.
            </p>
            <div className="articleGrid">
              {articles.map((article, index) => (
                <article key={article.id} className="articleCard revealTarget">
                  <p className="articleNumber" aria-hidden="true">
                    {index + 1}
                  </p>
                  <p className="cardCategory">
                    {article.date} · {article.readingTime} read
                  </p>
                  <h3>{article.title}</h3>
                  <p>{article.summary}</p>
                  <div className="tags">
                    {article.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="articleActions">
                    <a className="primaryButton small" href={"/blog/" + article.categorySlug + "/" + article.id}>
                      Read the article
                    </a>
                    <a className="quietButton small" href={article.mediumUrl} target="_blank" rel="noopener noreferrer">
                      Read on Medium
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section creamSection" aria-labelledby="projectsTitle">
          <div className="sectionInner">
            <p className="eyebrow">Featured work</p>
            <h2 id="projectsTitle">Eleven working projects, every one live</h2>
            <p className="sectionLead">
              Portfolio projects built by Ibrahim Khalil Ullah in December 2026 with sample data, presented honestly and
              built properly for hiring managers who judge by working software. Open any live demo, read the code, and
              judge the craft for yourself.
            </p>

            <div className="lensBar" role="group" aria-label="Choose how to view the work">
              {lensOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={lens === option.id}
                  className={lens === option.id ? "lensButton active" : "lensButton"}
                  onClick={() => setLens(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <p className="lensNote" aria-live="polite">
              {activeLens.note}
            </p>

            <div className="toolbar">
              <div className="chips" role="group" aria-label="Project categories">
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={category === c}
                    className={category === c ? "chip active" : "chip"}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <label className="searchWrap">
                <span>Search projects</span>
                <input
                  id="projectSearch"
                  className="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Try Next.js, booking or SEO"
                />
              </label>
            </div>

            <div className="resultRow">
              <p className="resultCount" aria-live="polite">
                Showing {shown.length} of {projects.length} projects, featured projects first. Press <kbd>/</kbd> to
                search.
              </p>
              {filtersActive && (
                <button type="button" className="clearFilters" onClick={clearFilters}>
                  Clear lens, search and filters
                </button>
              )}
            </div>

            {shown.length === 0 ? (
              <div className="empty">
                {lens === "video" ? (
                  <>
                    <h3>Video creative lives in its own section</h3>
                    <p>
                      Client video work is not listed as software projects. See the craft process and request full
                      samples privately.
                    </p>
                    <div className="emptyActions">
                      <a className="primaryButton small" href="#video">
                        See video creative
                      </a>
                      <button type="button" className="quietButton dark" onClick={clearFilters}>
                        Show all projects
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h3>No projects match this view</h3>
                    <p>Try a different word, lens or category, or start again with every project.</p>
                    <button type="button" className="primaryButton small" onClick={clearFilters}>
                      Show all projects
                    </button>
                  </>
                )}
              </div>
            ) : (
              <div className="grid">
                {shown.map((p) => (
                  <article key={p.name} className="card revealTarget">
                    <div className="cardPreview" aria-hidden="true">
                      <span className="previewDot" />
                      <span className="previewLine gold" />
                      <span className="previewLine cream" />
                      {p.featured ? <span className="featuredBadge">Featured</span> : null}
                    </div>
                    <div className="cardBody">
                      <p className="cardCategory">{p.category}</p>
                      <h3>{p.name}</h3>
                      <p>{p.summary}</p>
                      <ul>
                        {p.features.slice(0, 3).map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                      <div className="tags">
                        {p.stack.map((s) => (
                          <span key={s}>{s}</span>
                        ))}
                      </div>
                      <div className="cardActions">
                        <a className="primaryButton small" href={p.liveUrl} target="_blank" rel="noreferrer">
                          Live demo
                        </a>
                        <a className="quietButton dark small" href={p.githubUrl} target="_blank" rel="noreferrer">
                          View code
                        </a>
                        <button
                          type="button"
                          className="detailButton"
                          onClick={(event) => openDetails(p, event.currentTarget)}
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="video" className="section darkSection" aria-labelledby="videoTitle">
          <div className="sectionInner">
            <p className="eyebrowGold">Video creative</p>
            <h2 id="videoTitle">Meta ads video that feels human first</h2>
            <p className="sectionLead light">
              Emotional Bengali storytelling for local healthcare clinic clients, built for vertical feeds. A clear
              hook, a story people recognise, scene by scene sound design, and an end card that tells the viewer exactly
              what to do next.
            </p>
            <div className="videoLayout">
              <div className="phoneFrames" aria-label="Illustrative frames from the video craft process">
                <figure className="phoneFrame frameHook">
                  <span className="frameTime">0 to 3 seconds</span>
                  <figcaption>
                    <strong>The hook</strong>
                    <span>One line. One feeling. The scroll stops.</span>
                  </figcaption>
                </figure>
                <figure className="phoneFrame frameStory">
                  <span className="frameTime">The story</span>
                  <figcaption>
                    <strong>A patient journey</strong>
                    <span>Quiet scenes, honest emotion, no noise.</span>
                  </figcaption>
                </figure>
                <figure className="phoneFrame frameEnd">
                  <span className="frameTime">End card</span>
                  <figcaption>
                    <strong>Name and next step</strong>
                    <span>Clear, calm, easy to remember.</span>
                  </figcaption>
                </figure>
              </div>
              <div>
                <ol className="craftList">
                  {videoCraft.map((item, index) => (
                    <li key={item.step} className="revealTarget">
                      <span className="craftNumber" aria-hidden="true">
                        {index + 1}
                      </span>
                      <div>
                        <h3>
                          {item.step} <span>{item.time}</span>
                        </h3>
                        <p>{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="videoNote">
                  The frames above illustrate the process. Full client samples are shared privately on request, so
                  client work stays protected.
                </p>
                <a
                  className="primaryButton"
                  href={`mailto:${email}?subject=${encodeURIComponent("Video creative samples request")}`}
                >
                  Request video samples
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="section creamSection" aria-labelledby="experienceTitle">
          <div className="sectionInner splitSection">
            <div>
              <p className="eyebrow">Experience</p>
              <h2 id="experienceTitle">The road so far, dates in the open</h2>
              <p className="sectionLead">
                Field experience in SEO, outreach and digital marketing since September 2020, full stack product work
                with a New York remote team, and a computer science degree underneath it all.
              </p>
              <a className="quietButton dark" href={linkedinUrl} target="_blank" rel="noreferrer">
                See LinkedIn profile
              </a>
            </div>
            <div className="timeline">
              {timeline.map((item) => (
                <article key={`${item.role}-${item.period}`} className="timelineItem revealTarget">
                  <span className="timelineDot" aria-hidden="true" />
                  <p className="timelinePeriod">{item.period}</p>
                  <h3>{item.role}</h3>
                  <p className="timelinePlace">{item.place}</p>
                  <p className="timelineDetail">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section lightSection" aria-labelledby="skillsTitle">
          <div className="sectionInner">
            <p className="eyebrow">Skills and credibility</p>
            <h2 id="skillsTitle">Explore the skill set, one area at a time</h2>
            <p className="sectionLead">
              No invented percentage bars. Choose an area, read what sits inside it, then check the certificates and
              live proof behind the claim.
            </p>
            <div className="skillTabs" role="tablist" aria-label="Skill areas">
              {skillGroups.map((group, index) => (
                <button
                  key={group.title}
                  type="button"
                  role="tab"
                  aria-selected={skillTab === index}
                  className={skillTab === index ? "skillTab active" : "skillTab"}
                  onClick={() => setSkillTab(index)}
                >
                  {group.title}
                </button>
              ))}
            </div>
            <article className="skillPanel" aria-live="polite">
              <div>
                <h3>{skillGroups[skillTab].title}</h3>
                <p>{skillGroups[skillTab].note}</p>
              </div>
              <div className="tags large">
                {skillGroups[skillTab].skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
            <div className="certBlock">
              <h3>Certificates held</h3>
              <ul className="certList">
                {certificates.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="faq" className="section creamSection" aria-labelledby="faqTitle">
          <div className="sectionInner">
            <p className="eyebrow">Questions and answers</p>
            <h2 id="faqTitle">Clear answers, before you ask</h2>
            <p className="sectionLead">
              The questions hiring managers, founders and marketing teams ask first about Ibrahim Khalil Ullah, answered
              plainly with the same facts used across this site, LinkedIn and GitHub.
            </p>
            <div className="faqGrid">
              {faqs.map((item) => (
                <article key={item.question} className="faqCard revealTarget">
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              ))}
              <article className="faqCard faqCta revealTarget">
                <h3>Still deciding?</h3>
                <p>
                  Open one live project, read one article, then send one message. The proof does the talking, and the
                  reply comes quickly.
                </p>
                <a className="primaryButton small" href="#contact">
                  Go to contact
                </a>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="section contactSection" aria-labelledby="contactTitle">
          <div className="sectionInner">
            <p className="eyebrowGold">Contact</p>
            <h2 id="contactTitle">Let us build something people can find</h2>
            <p className="sectionLead light">
              Open to full stack engineer, SEO specialist and growth roles, working remotely with teams across 26
              countries, including the US and Canada, from my base in Bangladesh. Available 24/7, I reply to messages
              quickly, at any time.
            </p>
            <div className="contactGrid">
              <div className="contactCard revealTarget">
                <span>Email</span>
                <strong>{email}</strong>
                <div className="contactActions">
                  <a className="primaryButton small" href={`mailto:${email}`}>
                    Write an email
                  </a>
                  <button type="button" className="quietButton small" onClick={copyEmail}>
                    {copied ? "Copied" : "Copy email"}
                  </button>
                </div>
                <p className="copyStatus" role="status" aria-live="polite">
                  {copied
                    ? "Email address copied. Paste it wherever you write your message."
                    : copyFailed
                      ? "Copy was blocked by the browser. Select the email address above and copy it manually."
                      : ""}
                </p>
              </div>
              <a className="contactCard linkCard revealTarget" href={linkedinUrl} target="_blank" rel="noreferrer">
                <span>LinkedIn</span>
                <strong>ibrahim-khalil-ullah</strong>
                <p>Experience, roles and a direct message away.</p>
              </a>
              <a className="contactCard linkCard revealTarget" href={githubUrl} target="_blank" rel="noreferrer">
                <span>GitHub</span>
                <strong>ibrahimkhalilullah0007</strong>
                <p>All eleven projects with code, ready to read.</p>
              </a>
              <div className="contactCard revealTarget">
                <span>Location</span>
                <strong>Cumilla, Bangladesh</strong>
                <p>Working remotely with teams anywhere in the world.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          <strong>Ibrahim Khalil Ullah</strong> · Full stack engineer and SEO specialist · Bramonpara, Cumilla,
          Bangladesh 3500 · +8801728057536 · ibrahimkhalilullah9161@gmail.com
        </p>
        <nav aria-label="Footer navigation">
          <a href="#top">Back to top</a>
          <a href="#paths">Paths</a>
          <a href="#marketing">Marketing</a>
          <a href="#research">Research</a>
          <a href="#projects">Projects</a>
          <a href="#video">Video</a>
          <a href="#faq">Questions</a>
          <a href="/blog">Blog</a>
          <a href="/services/seo-aio-aeo-geo">SEO services</a>
          <a href="/start">Start a project</a>
          <a href="#contact">Contact</a>
          <a href={githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </nav>
        <p className="footerNote">
          Portfolio projects built in December 2026 with sample data labelled as sample. No client results are claimed.
        </p>
      </footer>

      <ConsentBanner />

      {openArticle ? (
        <div className="modalBackdrop" role="presentation" onClick={closeArticleReader}>
          <div
            ref={articleModalRef}
            className="modal articleModal"
            role="dialog"
            aria-modal="true"
            aria-label={openArticle.title}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="modalClose" onClick={closeArticleReader} aria-label="Close article">
              ×
            </button>
            <p className="cardCategory">
              Research and writing · {openArticle.date} · {openArticle.readingTime} read
            </p>
            <h2>{openArticle.title}</h2>
            <div className="tags">
              {openArticle.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <ArticleBody body={openArticle.body} />
            <div className="cardActions">
              <button type="button" className="quietButton dark small" onClick={closeArticleReader}>
                Back to the showcase
              </button>
              <a className="primaryButton small" href="#contact" onClick={closeArticleReader}>
                Talk about this work
              </a>
            </div>
          </div>
        </div>
      ) : null}

      {selected ? (
        <div className="modalBackdrop" role="presentation" onClick={closeDetails}>
          <div
            ref={modalRef}
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} details`}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="modalClose" onClick={closeDetails} aria-label="Close details">
              ×
            </button>
            <p className="cardCategory">{selected.category}</p>
            <h2>{selected.name}</h2>
            <p>{selected.summary}</p>
            <h3>Key features</h3>
            <ul>
              {selected.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <h3>What it proves</h3>
            <p>{selected.proves}</p>
            <div className="tags">
              {selected.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <div className="cardActions">
              <a className="primaryButton small" href={selected.liveUrl} target="_blank" rel="noreferrer">
                Open live demo
              </a>
              <a className="quietButton dark small" href={selected.githubUrl} target="_blank" rel="noreferrer">
                Read the code
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

const segmentValues: Segment[] = [
  "seo-aio-aeo-geo",
  "meta-ads",
  "full-stack-development",
  "video-ad-creative",
  "other",
];

export default function App() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const parts = path.split("/").filter(Boolean);

  if (path === "/") return <HomePage />;
  if (path === "/blog") return <BlogIndexPage />;
  if (parts[0] === "blog" && parts[1] === "topic" && parts[2]) return <TopicPage slug={parts[2]} />;
  if (parts[0] === "blog" && parts.length === 2) return <CategoryPage slug={parts[1]} />;
  if (parts[0] === "blog" && parts.length === 3) return <ArticlePage categorySlug={parts[1]} articleId={parts[2]} />;
  if (parts[0] === "services" && parts[1]) return <PillarPage slug={parts[1]} />;
  if (parts[0] === "landing" && parts[1]) return <LandingPage slug={parts[1]} />;
  if (path === "/start") {
    const requested = new URLSearchParams(window.location.search).get("segment") as Segment | null;
    return <StartPage segment={requested && segmentValues.includes(requested) ? requested : undefined} />;
  }
  return <NotFoundPage />;
}
