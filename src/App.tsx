import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
      "A booking flow for a sample clinic, with doctor search, date and time slot picking, validated forms and booking management.",
    features: [
      "Doctor search with specialty filtering",
      "Date and slot picker with clear availability",
      "Validated booking form with confirmation",
      "My bookings view with cancel action",
    ],
    proves: "Careful form design and state handling for a service business where trust matters.",
    stack: ["React", "TypeScript", "Vite"],
    liveUrl: "https://clinic-appointment-booking-five.vercel.app",
    githubUrl: "https://github.com/ibrahimkhalilullah0007/clinic-appointment-booking",
  },
  {
    name: "Commerce Storefront",
    category: "Commerce",
    lens: "dev",
    summary:
      "An online shop with product search and filters, a cart, a checkout form with validation and an order confirmation view.",
    features: [
      "Search with category and price filters",
      "Cart with quantity controls and totals",
      "Checkout form with validation",
      "Order confirmation with a clean summary",
    ],
    proves: "Commerce fundamentals done properly, from browsing to a confident checkout.",
    stack: ["React", "TypeScript", "Vite"],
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
    ],
    proves: "Data modelling for a real personal workflow, with numbers that guide the next action.",
    stack: ["React", "TypeScript", "Vite"],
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
    intent: "Informational intent. The customer has a problem and searches for answers, not brands yet.",
    content: "Guides, explainers and answer first articles that name the problem clearly.",
    action:
      "SEO earns the ranking, AEO wins the direct answer, and GEO earns the citation inside generated answers, so the brand is present at the first question.",
  },
  {
    title: "Consideration",
    intent: "Commercial investigation intent. The customer compares options, prices and proof.",
    content: "Comparison pages, service pages, case style proof and clear topic clusters.",
    action:
      "Topic clusters cover the subject completely, AIO keeps facts consistent for AI systems, and outreach builds the authority signals that move a brand onto the shortlist.",
  },
  {
    title: "Decision",
    intent: "Transactional intent. The customer is ready to buy, book or contact, and wants the fastest safe route.",
    content: "Product and booking pages with clear pricing, trust signals and one main action.",
    action:
      "Technical SEO keeps pages fast and indexable, schema clarifies offers, and conversion tracking measures the delivered result, not only the click.",
  },
  {
    title: "Retention",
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
    href: "#visibility",
    linkLabel: "Read the visibility system",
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

export default function App() {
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
  const modalRef = useRef<HTMLDivElement | null>(null);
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
    const ids = ["journey", "visibility", "projects", "video", "experience", "skills", "contact"];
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
      if (typing || selected !== null || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "/") {
        event.preventDefault();
        document.getElementById("projectSearch")?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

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
  }, [shown, lens]);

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
    ["journey", "Journey"],
    ["visibility", "Search visibility"],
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
          <a className="navCta" href="#contact" aria-current={activeSection === "contact" ? "true" : undefined}>
            Contact
          </a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="heroAura" aria-hidden="true" />
        <div className="heroInner">
          <div className="heroText">
            <p className="eyebrowGold">Full stack developer and SEO specialist</p>
            <h1>
              Ibrahim
              <span>Khalil Ullah</span>
            </h1>
            <p className="heroPromise">I build complete products, then help them get found.</p>
            <p className="heroIntro">
              Engineering proof and marketing proof in one person. React, Next.js and TypeScript on the front, Node.js
              and MongoDB behind it, and SEO, AIO, AEO and GEO bringing the right people to the door.
            </p>
            <p className="heroCurrent">
              Currently part time SEO Specialist at WishCare. Cumilla, Bangladesh, working remotely. Field experience
              since September 2020.
            </p>
            <div className="heroActions">
              <a className="primaryButton" href="#projects">
                View 11 live projects
              </a>
              <a className="quietButton" href="#contact">
                Contact me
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
                <dt>2020</dt>
                <dd>B.Sc. Computer Science and Engineering</dd>
              </div>
            </dl>
          </div>
          <div className="heroPortrait">
            <div className="portraitFrame" ref={portraitRef} onMouseMove={tiltPortrait} onMouseLeave={resetPortrait}>
              <img
                src="/avatar.jpg"
                alt="Portrait of Ibrahim Khalil Ullah, full stack developer and SEO specialist"
                width="560"
                height="560"
              />
              <p className="portraitCaption">Calm confidence, clear proof, fast replies.</p>
            </div>
            <p className="availabilityChip">
              <span className="pulse" aria-hidden="true" />
              Available 24/7, I reply to messages quickly, at any time.
            </p>
            <div className="heroChips" aria-label="Core strengths">
              <span>SEO · AIO · AEO · GEO</span>
              <span>Meta ads video creative</span>
            </div>
          </div>
        </div>
        <a className="scrollCue" href="#journey">
          <span aria-hidden="true">↓</span> Start the journey
        </a>
      </header>

      <main>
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
                Stage {journeyStep + 1} of {journey.length}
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

              <div className="eeatBlock">
                <p className="eyebrowGold">E-E-A-T</p>
                <h3 className="eeatTitle">Experience, Expertise, Authoritativeness, Trustworthiness</h3>
                <p className="sectionLead light">
                  Google and AI answer systems judge content by E-E-A-T. Here is each signal, in plain words, tied to
                  proof you can check on this page.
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
                  Each cluster has one pillar section, one search intent and internal links to its neighbours, so a
                  visitor and a search engine both understand how the topics connect. That structure is the SEO
                  thinking, applied to my own site.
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
          </div>
        </section>

        <section id="projects" className="section creamSection" aria-labelledby="projectsTitle">
          <div className="sectionInner">
            <p className="eyebrow">Featured work</p>
            <h2 id="projectsTitle">Eleven working projects, every one live</h2>
            <p className="sectionLead">
              Portfolio projects built in December 2026 with sample data, presented honestly and built properly. Open
              any live demo, read the code, and judge the craft for yourself.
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

        <section id="contact" className="section contactSection" aria-labelledby="contactTitle">
          <div className="sectionInner">
            <p className="eyebrowGold">Contact</p>
            <h2 id="contactTitle">Let us build something people can find</h2>
            <p className="sectionLead light">
              Open to full stack developer, SEO specialist and growth roles, remote worldwide from Bangladesh. Available
              24/7, I reply to messages quickly, at any time.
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
          <strong>Ibrahim Khalil Ullah</strong> · Full stack developer and SEO specialist · Cumilla, Bangladesh
        </p>
        <nav aria-label="Footer navigation">
          <a href="#top">Back to top</a>
          <a href="#projects">Projects</a>
          <a href="#video">Video</a>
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
