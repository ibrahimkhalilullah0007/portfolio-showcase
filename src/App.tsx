import { useEffect, useMemo, useRef, useState } from "react";

const githubUrl = "https://github.com/ibrahimkhalilullah0007";
const linkedinUrl = "https://www.linkedin.com/in/ibrahim-khalil-ullah/";
const email = "ibrahimkhalilullah9161@gmail.com";

type Project = {
  name: string;
  category: string;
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
    name: "Outreach Tracker",
    category: "Full stack",
    summary:
      "A complete client and server app to track SEO outreach prospects, follow up dates and replies, with search, filters, due warnings and CSV export.",
    features: [
      "REST API built with Express and clear route structure",
      "MongoDB data model with a safe fallback store for the demo",
      "Search, status filters and due date warnings",
      "CSV export for reporting and handover",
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
    category: "Marketing tools",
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
    category: "Marketing tools",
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

const categories = ["All projects", ...Array.from(new Set(projects.map((p) => p.category)))];

const skillGroups = [
  {
    title: "Frontend",
    note: "Interfaces that feel fast, clear and trustworthy on every screen size.",
    skills: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Responsive design", "Form validation"],
  },
  {
    title: "Backend",
    note: "APIs and data models that stay simple to read and safe to change.",
    skills: ["Node.js", "Express", "MongoDB", "REST APIs", "Authentication flows", "Data modelling"],
  },
  {
    title: "Growth",
    note: "The marketing layer most developers never learn, built into every product.",
    skills: ["SEO", "Outreach", "Meta Ads", "Google Ads", "Conversion tracking", "Analytics"],
  },
  {
    title: "Tools and craft",
    note: "Clean code, honest presentation and creative work when the product needs it.",
    skills: ["Git", "GitHub", "Vercel", "Adobe Premiere Pro", "Video ad creative", "Copywriting"],
  },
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

const services = [
  {
    title: "Full stack product builds",
    detail:
      "Interface, API, database and deployment in one pair of hands, so your product ships without handover gaps.",
  },
  {
    title: "Growth ready from day one",
    detail:
      "Technical SEO, tracking and measurement planned into the build, so launch day is also the first day of learning.",
  },
  {
    title: "Marketing tools and dashboards",
    detail:
      "Audit views, campaign planners and analytics screens that turn specialist knowledge into daily team habits.",
  },
  {
    title: "Creative that converts",
    detail:
      "Meta ads and Bengali storytelling video creative, edited in Adobe Premiere Pro, made for real clinic and commerce audiences.",
  },
];

export default function App() {
  const [category, setCategory] = useState("All projects");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [activeSection, setActiveSection] = useState("projects");
  const [scrollProgress, setScrollProgress] = useState(0);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const shown = useMemo(() => {
    const query = search.trim().toLowerCase();
    return [...projects]
      .sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false))
      .filter((p) => {
        const inCategory = category === "All projects" || p.category === category;
        const inSearch =
          query === "" ||
          p.name.toLowerCase().includes(query) ||
          p.summary.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.stack.join(" ").toLowerCase().includes(query);
        return inCategory && inSearch;
      });
  }, [category, search]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
        window.setTimeout(() => lastFocusedRef.current?.focus(), 0);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const ids = ["skills", "explore", "projects", "experience", "services", "contact"];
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
    const closeButton = modal?.querySelector<HTMLElement>(".modalClose");
    closeButton?.focus();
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
    const items = Array.from(document.querySelectorAll(".card, .skillCard, .serviceCard, .timelineItem, .contactCard"));
    if (typeof IntersectionObserver === "undefined") return;
    items.forEach((item) => item.classList.add("reveal"));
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
  }, [shown]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopied(false), 2400);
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
    setCategory("All projects");
    setSearch("");
  };

  const filtersActive = category !== "All projects" || search.trim() !== "";

  return (
    <div className="page">
      <a className="skipLink" href="#projects">
        Skip to projects
      </a>
      <div className="scrollProgress" aria-hidden="true">
        <span style={{ width: scrollProgress + "%" }} />
      </div>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top">
          <span className="brandMark" aria-hidden="true">
            IK
          </span>
          <span>Ibrahim Khalil Ullah</span>
        </a>
        <div className="navLinks">
          {[
            ["skills", "Skills"],
            ["explore", "How to explore"],
            ["projects", "Projects"],
            ["experience", "Experience"],
            ["services", "What I bring"],
          ].map(([id, label]) => (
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
        <div className="heroGlow" aria-hidden="true" />
        <div className="heroInner">
          <div className="heroText">
            <p className="availability">
              <span className="pulse" aria-hidden="true" />
              Available 24/7, I reply to messages quickly, at any time.
            </p>
            <h1>I build web products people can use, and search engines can find.</h1>
            <p className="role">Ibrahim Khalil Ullah, Full Stack Developer and SEO Specialist</p>
            <p className="intro">
              React and TypeScript on the front, Node.js, Express and MongoDB on the back, and SEO, outreach and paid
              media bringing the right people to the door. Based in Cumilla, Bangladesh, working remotely with teams
              anywhere.
            </p>
            <div className="heroActions">
              <a className="primaryButton" href="#projects">
                Explore 10 live projects
              </a>
              <a className="ghostButton" href={linkedinUrl} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a className="ghostButton" href={githubUrl} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
            <div className="stats" aria-label="Highlights">
              <div>
                <strong>10</strong>
                <span>live projects with code</span>
              </div>
              <div>
                <strong>2020</strong>
                <span>in SEO and outreach since</span>
              </div>
              <div>
                <strong>4</strong>
                <span>roles across product and growth</span>
              </div>
              <div>
                <strong>Remote</strong>
                <span>worldwide, based in Bangladesh</span>
              </div>
            </div>
          </div>
          <div className="heroPhotoWrap">
            <img className="heroPhoto" src="/avatar.jpg" alt="Portrait of Ibrahim Khalil Ullah" />
            <div className="photoCard">
              <strong>Engineering meets growth</strong>
              <span>Full stack builds with SEO and tracking planned in from the first commit.</span>
            </div>
          </div>
        </div>
      </header>

      <main className="content">
        <section id="skills" className="section">
          <p className="eyebrow">Skills</p>
          <h2>One stack for building, one mindset for growth</h2>
          <p className="sectionLead">
            Most developers ship the product and hope people find it. Most marketers promote a product they cannot
            improve. I work on both sides, so the build and the growth plan agree with each other.
          </p>
          <div className="skillGrid">
            {skillGroups.map((group) => (
              <article key={group.title} className="skillCard">
                <h3>{group.title}</h3>
                <p>{group.note}</p>
                <div className="tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="explore" className="section explore">
          <p className="eyebrow">For employers</p>
          <h2>How to explore this showcase</h2>
          <p className="sectionLead">
            Five quick steps take you from a first look to the code behind the work, so you can judge the craft for
            yourself.
          </p>
          <ol className="exploreSteps">
            <li>
              <h3>Start with the projects</h3>
              <p>
                Use the category chips or the search box just below to narrow ten live projects to the kind of work you
                are hiring for.
              </p>
            </li>
            <li>
              <h3>Open a live demo</h3>
              <p>
                Choose Live demo on any card and try the working product in a new tab. Every project uses clearly
                labelled sample data.
              </p>
            </li>
            <li>
              <h3>Read the code</h3>
              <p>Choose View code to open the repository and see how the project is structured and typed.</p>
            </li>
            <li>
              <h3>Check the details</h3>
              <p>
                Choose Details for the key features, the stack and what that project proves, without leaving this page.
              </p>
            </li>
            <li>
              <h3>Meet the person behind it</h3>
              <p>
                Read the experience timeline, then use the contact section to copy the email address or open LinkedIn
                and GitHub.
              </p>
            </li>
          </ol>
          <a className="primaryButton exploreCta" href="#projects">
            Explore the projects
          </a>
        </section>

        <section id="projects" className="section">
          <p className="eyebrow">Featured work</p>
          <h2>Ten working projects, every one live</h2>
          <p className="sectionLead">
            Portfolio projects built in December 2026 with sample data, presented honestly and built properly. Open any
            live demo, read the code, and judge the craft for yourself.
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
            <input
              id="projectSearch"
              className="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects or stack"
              aria-label="Search projects"
            />
          </div>

          <div className="resultRow">
            <p className="resultCount" aria-live="polite">
              Showing {shown.length} of {projects.length} projects, featured projects first. Press <kbd>/</kbd> to
              search.
            </p>
            {filtersActive && (
              <button type="button" className="clearFilters" onClick={clearFilters}>
                Clear search and filters
              </button>
            )}
          </div>

          {shown.length === 0 ? (
            <div className="empty">
              <p>No projects match this search. Try a different word or category, or start again with every project.</p>
              <button type="button" className="primaryButton small" onClick={clearFilters}>
                Show all projects
              </button>
            </div>
          ) : (
            <div className="grid">
              {shown.map((p) => (
                <article key={p.name} className="card">
                  <div className="cardTop">
                    <div className="cardTopRow">
                      <span className="cardCategory">{p.category}</span>
                      {p.featured ? <span className="featuredBadge">Featured</span> : null}
                    </div>
                    <strong>{p.name}</strong>
                  </div>
                  <div className="cardBody">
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
                      <a className="ghostButton small" href={p.githubUrl} target="_blank" rel="noreferrer">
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
        </section>

        <section id="experience" className="section">
          <p className="eyebrow">Experience</p>
          <h2>The road so far</h2>
          <p className="sectionLead">
            Field experience in SEO, outreach and digital marketing since September 2020, full stack product work with a
            New York remote team, and a computer science degree underneath it all.
          </p>
          <div className="timeline">
            {timeline.map((item) => (
              <article key={`${item.role}-${item.period}`} className="timelineItem">
                <div className="timelineDot" aria-hidden="true" />
                <p className="timelinePeriod">{item.period}</p>
                <h3>{item.role}</h3>
                <p className="timelinePlace">{item.place}</p>
                <p className="timelineDetail">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="section">
          <p className="eyebrow">What I bring</p>
          <h2>Why teams hire the bridge, not just the builder</h2>
          <div className="serviceGrid">
            {services.map((service, index) => (
              <article key={service.title} className="serviceCard">
                <span className="serviceNumber" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{service.title}</h3>
                <p>{service.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <p className="eyebrow">Contact</p>
          <h2>Let us build something people can find</h2>
          <p className="sectionLead">
            Open to full stack developer and SEO specialist roles, remote worldwide. Available 24/7, I reply to messages
            quickly, at any time.
          </p>
          <div className="contactGrid">
            <div className="contactCard">
              <span>Email</span>
              <strong>{email}</strong>
              <div className="contactActions">
                <a className="primaryButton small" href={`mailto:${email}`}>
                  Write an email
                </a>
                <button type="button" className="ghostButton small" onClick={copyEmail}>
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
            <a className="contactCard linkCard" href={linkedinUrl} target="_blank" rel="noreferrer">
              <span>LinkedIn</span>
              <strong>ibrahim-khalil-ullah</strong>
              <p>Experience, roles and a direct message away.</p>
            </a>
            <a className="contactCard linkCard" href={githubUrl} target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <strong>ibrahimkhalilullah0007</strong>
              <p>All ten projects with code, ready to read.</p>
            </a>
            <div className="contactCard">
              <span>Location</span>
              <strong>Cumilla, Bangladesh</strong>
              <p>Working remotely with teams anywhere in the world.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Ibrahim Khalil Ullah, Full Stack Developer and SEO Specialist.</p>
        <p>
          <a href="#top">Back to top</a>
        </p>
        <p>
          <a href="#projects">Projects</a>
          <span aria-hidden="true"> · </span>
          <a href={githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <span aria-hidden="true"> · </span>
          <a href={linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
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
            <div className="modalTop">
              <span className="cardCategory">{selected.category}</span>
              <h2>{selected.name}</h2>
            </div>
            <div className="modalBody">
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
                <a className="ghostButton small" href={selected.githubUrl} target="_blank" rel="noreferrer">
                  Read the code
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
