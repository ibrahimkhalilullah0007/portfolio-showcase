import { useEffect, useRef, useState } from "react";
import {
  analyticsConfigured,
  attributionParams,
  captureAttribution,
  generateLeadId,
  identifyLeadInClarity,
  loadMeasurementScripts,
  readConsent,
  saveConsent,
  submissionTimestamp,
  track,
  trackContactClick,
  trackLeadOnce,
} from "./analytics";
import { segmentOptions, type Segment } from "./content";

export const SITE_URL = "https://ibrahimkhalilullah.vercel.app";
export const EMAIL = "ibrahimkhalilullah9161@gmail.com";
export const PHONE_DISPLAY = "+880 1728 057536";
export const WHATSAPP_URL = "https://wa.me/8801728057536";

export function usePageMeta(title: string, description: string, path: string, schema?: object) {
  const schemaText = schema ? JSON.stringify(schema) : "";
  useEffect(() => {
    document.title = title;
    const setMeta = (selector: string, value: string) => {
      const element = document.head.querySelector(selector);
      if (element) element.setAttribute("content", value);
    };
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', SITE_URL + path);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", SITE_URL + path);

    let script: HTMLScriptElement | null = null;
    if (schemaText) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.pageSchema = "true";
      script.textContent = schemaText;
      document.head.appendChild(script);
    }
    captureAttribution();
    track("page_view", { ...attributionParams() });
    window.scrollTo(0, 0);
    return () => {
      if (script) script.remove();
    };
  }, [title, description, path, schemaText]);
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: SITE_URL + item.path,
    })),
  };
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => (
          <li key={item.path + item.name}>
            {index < items.length - 1 ? (
              <a href={item.path}>{item.name}</a>
            ) : (
              <span aria-current="page">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ConsentBanner() {
  const [visible, setVisible] = useState(() => analyticsConfigured && readConsent() === "unset");

  useEffect(() => {
    if (analyticsConfigured && readConsent() === "accepted") {
      loadMeasurementScripts();
    }
  }, []);

  if (!visible) return null;

  const choose = (state: "accepted" | "declined") => {
    saveConsent(state);
    setVisible(false);
    if (state === "accepted") loadMeasurementScripts();
  };

  return (
    <div className="consentBanner" role="region" aria-label="Measurement consent">
      <p>
        This site uses measurement cookies to understand which pages bring clients, through Google Analytics, the Meta
        Pixel and Microsoft Clarity. Nothing loads until you accept.
      </p>
      <div className="consentActions">
        <button type="button" className="primaryButton small" onClick={() => choose("accepted")}>
          Accept measurement
        </button>
        <button type="button" className="quietButton dark small" onClick={() => choose("declined")}>
          Decline
        </button>
      </div>
    </div>
  );
}

export function AuthorBox() {
  return (
    <aside className="authorBox" aria-label="About the author">
      <img src="/avatar.jpg" alt="Portrait of Ibrahim Khalil Ullah" width="84" height="84" loading="lazy" />
      <div>
        <p className="eyebrow">Written by</p>
        <h3>Ibrahim Khalil Ullah</h3>
        <p>
          Full stack engineer and SEO specialist. B.Sc. in Computer Science and Engineering, Britannia University, 2020.
          SEO, outreach and digital marketing since September 2020, with clients and teams across 26 countries,
          including the US and Canada. Part time SEO Specialist at WishCare today, previously Senior SEO Specialist at
          Growthx LLC, and full stack Software Engineer Intern with Prayers Connect, a New York remote team. Google
          Analytics, Google Ads Search and HubSpot AEO certificates held.
        </p>
        <p className="authorLinks">
          <a href="https://www.linkedin.com/in/ibrahim-khalil-ullah/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://github.com/ibrahimkhalilullah0007" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="/services/seo-aio-aeo-geo">SEO services</a>
          <a href="/start">Start a project</a>
        </p>
      </div>
    </aside>
  );
}

export function SubPageChrome({ children, focus }: { children: React.ReactNode; focus?: boolean }) {
  return (
    <div className="page subPage">
      <a className="skipLink" href="#main">
        Skip to content
      </a>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="Ibrahim Khalil Ullah, home">
          <span className="brandMark" aria-hidden="true">
            IK
          </span>
          <span className="brandName">Ibrahim Khalil Ullah</span>
        </a>
        {!focus && (
          <div className="navLinks">
            <a href="/services/seo-aio-aeo-geo">SEO</a>
            <a href="/services/meta-ads">Meta Ads</a>
            <a href="/services/full-stack-development">Development</a>
            <a href="/blog">Blog</a>
            <a href="/#projects">Projects</a>
            <a className="navCta" href="/start">
              Start a project
            </a>
          </div>
        )}
        {focus && (
          <div className="navLinks">
            <a
              className="navCta"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackContactClick("whatsapp", "landing")}
            >
              WhatsApp me
            </a>
          </div>
        )}
      </nav>
      <main id="main">{children}</main>
      <footer className="footer">
        <p>
          Ibrahim Khalil Ullah, full stack engineer and SEO specialist. Based in Bangladesh, working remotely across 26
          countries, including the US and Canada.
        </p>
        <p>Available 24/7, I reply to messages quickly, at any time.</p>
        {!focus && (
          <nav aria-label="Footer navigation">
            <a href="/blog">Blog</a>
            <a href="/services/seo-aio-aeo-geo">SEO services</a>
            <a href="/services/meta-ads">Meta Ads services</a>
            <a href="/services/full-stack-development">Development services</a>
            <a href="/start">Start a project</a>
            <a href={"mailto:" + EMAIL} onClick={() => trackContactClick("email", "footer")}>
              Email
            </a>
          </nav>
        )}
      </footer>
      <ConsentBanner />
    </div>
  );
}

type LeadState = {
  segment: Segment | "";
  goal: string;
  timeline: string;
  budget: string;
  name: string;
  email: string;
  phone: string;
  website: string;
  message: string;
};

const goalOptions = [
  "More qualified leads",
  "More sales or orders",
  "Better search and AI visibility",
  "A new product or website",
  "Fix what is not working",
  "Not sure yet, need advice",
];

const timelineOptions = ["Start this week", "Start this month", "Start in 1 to 3 months", "Planning ahead"];

const budgetOptions = [
  "Under 500 USD",
  "500 to 1000 USD",
  "1000 to 2500 USD",
  "2500 to 5000 USD",
  "Above 5000 USD",
  "Monthly retainer, discuss on call",
];

export function LeadForm({ presetSegment }: { presetSegment?: Segment }) {
  const [step, setStep] = useState(1);
  const [started, setStarted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback" | "error">("idle");
  const [lead, setLead] = useState<LeadState>({
    segment: presetSegment || "",
    goal: "",
    timeline: "",
    budget: "",
    name: "",
    email: "",
    phone: "",
    website: "",
    message: "",
  });
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [leadId, setLeadId] = useState("");
  const [submittedAt, setSubmittedAt] = useState("");
  const identityRef = useRef<{ leadId: string; submittedAt: string } | null>(null);

  const leadIdentity = () => {
    if (!identityRef.current) {
      identityRef.current = { leadId: generateLeadId(), submittedAt: submissionTimestamp() };
      setLeadId(identityRef.current.leadId);
      setSubmittedAt(identityRef.current.submittedAt);
    }
    return identityRef.current;
  };

  const leadEventParams = (method: string) => {
    const identity = leadIdentity();
    return {
      lead_id: identity.leadId,
      event_id: identity.leadId,
      submitted_at: identity.submittedAt,
      segment: lead.segment,
      goal: lead.goal,
      timeline: lead.timeline,
      budget: lead.budget,
      method,
      user_properties: { segment_interest: lead.segment },
      ...attributionParams(),
    };
  };

  const finishLead = (method: string) => {
    const identity = leadIdentity();
    trackLeadOnce(leadEventParams(method));
    identifyLeadInClarity(identity.leadId, {
      segment: lead.segment,
      funnel_step_reached: "3",
      budget_range: lead.budget,
      lead_submitted: "yes",
    });
  };

  const markStarted = (segment: string) => {
    if (!started) {
      setStarted(true);
      track("form_start", { segment: segment || "undecided", ...attributionParams() });
    }
  };

  const choose = (field: keyof LeadState, value: string) => {
    setLead((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    markStarted(field === "segment" ? value : lead.segment);
  };

  const validateStep = () => {
    const next: Record<string, string> = {};
    if (step === 1 && !lead.segment) next.segment = "Choose the service closest to your goal.";
    if (step === 2) {
      if (!lead.goal) next.goal = "Choose your main goal so the reply can be specific.";
      if (!lead.timeline) next.timeline = "Choose a timeline, planning ahead is a fine answer.";
    }
    if (step === 3) {
      if (!lead.budget) next.budget = "Choose a budget range, it keeps the proposal honest.";
      if (lead.name.trim().length < 2) next.name = "Please add your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email.trim())) next.email = "Please add a valid email address.";
      if (lead.phone.replace(/\D/g, "").length < 7)
        next.phone = "Please add a WhatsApp or phone number with country code.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (!validateStep()) return;
    track("form_step", {
      segment: lead.segment,
      step_completed: step,
      goal: lead.goal,
      timeline: lead.timeline,
      ...attributionParams(),
    });
    setStep(step + 1);
    headingRef.current?.focus();
  };

  const goBack = () => {
    setStep(step - 1);
    headingRef.current?.focus();
  };

  const leadSummary = () =>
    [
      "New project enquiry from the website funnel.",
      "Segment: " + lead.segment,
      "Goal: " + lead.goal,
      "Timeline: " + lead.timeline,
      "Budget: " + lead.budget,
      "Name: " + lead.name,
      "Email: " + lead.email,
      "WhatsApp or phone: " + lead.phone,
      lead.website ? "Website: " + lead.website : "",
      lead.message ? "Message: " + lead.message : "",
      "Lead ID: " + leadId,
      "Submitted at: " + submittedAt,
      "Attribution: " + JSON.stringify(attributionParams()),
    ]
      .filter(Boolean)
      .join("\n");

  const submit = async () => {
    if (status === "sending" || status === "sent") return;
    if (!validateStep()) return;
    setStatus("sending");
    const attribution = captureAttribution();
    const identity = leadIdentity();
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...lead,
          lead_id: identity.leadId,
          submitted_at: identity.submittedAt,
          attribution,
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { delivered?: boolean };
      if (response.ok && result.delivered) {
        setStatus("sent");
        finishLead("api");
      } else {
        setStatus("fallback");
      }
    } catch {
      setStatus("fallback");
    }
  };

  const confirmFallback = (channel: string) => {
    if (status === "sent") return;
    finishLead(channel);
    trackContactClick(channel, lead.segment);
    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <div className="leadForm successState" role="status">
        <p className="eyebrow">Enquiry received</p>
        <h3>Thank you, {lead.name.split(" ")[0]}. Your enquiry is on its way.</h3>
        <p>What happens next, in order:</p>
        <ol className="nextSteps">
          <li>
            Ibrahim reads your segment, goal, timeline and budget before replying, so the first reply is specific.
          </li>
          <li>You receive a reply by email or WhatsApp with honest next steps, scope and price guidance.</li>
          <li>If the fit is right, a short call agrees the plan. If it is not right, you still keep the advice.</li>
        </ol>
        <p>
          Your reference is <strong>{leadId}</strong>, submitted {submittedAt}. Quote it in any follow up message so
          your enquiry is found instantly.
        </p>
        <p>Available 24/7, I reply to messages quickly, at any time.</p>
      </div>
    );
  }

  const progress = Math.round((step / 3) * 100);

  return (
    <form
      className="leadForm"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (step < 3) goNext();
        else void submit();
      }}
    >
      <div className="formProgress" aria-label={"Step " + step + " of 3"}>
        <div className="formProgressBar">
          <span style={{ width: progress + "%" }} />
        </div>
        <p>
          Step {step} of 3.{" "}
          {step === 1 ? "Choose your segment." : step === 2 ? "Goal and timeline." : "Budget and contact."}
        </p>
      </div>

      {step === 1 && (
        <fieldset>
          <legend>
            <h3 ref={headingRef} tabIndex={-1}>
              What do you need most?
            </h3>
          </legend>
          <div className="optionGrid">
            {segmentOptions.map((option) => (
              <label
                key={option.value}
                className={lead.segment === option.value ? "optionCard selected" : "optionCard"}
              >
                <input
                  type="radio"
                  name="segment"
                  value={option.value}
                  checked={lead.segment === option.value}
                  onChange={() => choose("segment", option.value)}
                />
                <strong>{option.label}</strong>
                <span>{option.hint}</span>
              </label>
            ))}
          </div>
          {errors.segment && <p className="fieldError">{errors.segment}</p>}
        </fieldset>
      )}

      {step === 2 && (
        <fieldset>
          <legend>
            <h3 ref={headingRef} tabIndex={-1}>
              Your goal and timeline
            </h3>
          </legend>
          <p className="fieldLabel">Main goal</p>
          <div className="optionGrid compact">
            {goalOptions.map((goal) => (
              <label key={goal} className={lead.goal === goal ? "optionCard selected" : "optionCard"}>
                <input
                  type="radio"
                  name="goal"
                  value={goal}
                  checked={lead.goal === goal}
                  onChange={() => choose("goal", goal)}
                />
                <strong>{goal}</strong>
              </label>
            ))}
          </div>
          {errors.goal && <p className="fieldError">{errors.goal}</p>}
          <p className="fieldLabel">Timeline</p>
          <div className="optionGrid compact">
            {timelineOptions.map((timeline) => (
              <label key={timeline} className={lead.timeline === timeline ? "optionCard selected" : "optionCard"}>
                <input
                  type="radio"
                  name="timeline"
                  value={timeline}
                  checked={lead.timeline === timeline}
                  onChange={() => choose("timeline", timeline)}
                />
                <strong>{timeline}</strong>
              </label>
            ))}
          </div>
          {errors.timeline && <p className="fieldError">{errors.timeline}</p>}
        </fieldset>
      )}

      {step === 3 && (
        <fieldset>
          <legend>
            <h3 ref={headingRef} tabIndex={-1}>
              Budget and contact details
            </h3>
          </legend>
          <p className="fieldLabel">Budget range</p>
          <div className="optionGrid compact">
            {budgetOptions.map((budget) => (
              <label key={budget} className={lead.budget === budget ? "optionCard selected" : "optionCard"}>
                <input
                  type="radio"
                  name="budget"
                  value={budget}
                  checked={lead.budget === budget}
                  onChange={() => choose("budget", budget)}
                />
                <strong>{budget}</strong>
              </label>
            ))}
          </div>
          {errors.budget && <p className="fieldError">{errors.budget}</p>}

          <div className="fieldGrid">
            <label>
              Your name
              <input
                type="text"
                autoComplete="name"
                value={lead.name}
                onChange={(event) => choose("name", event.target.value)}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <span className="fieldError">{errors.name}</span>}
            </label>
            <label>
              Email
              <input
                type="email"
                autoComplete="email"
                value={lead.email}
                onChange={(event) => choose("email", event.target.value)}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <span className="fieldError">{errors.email}</span>}
            </label>
            <label>
              WhatsApp or phone, with country code
              <input
                type="tel"
                autoComplete="tel"
                value={lead.phone}
                onChange={(event) => choose("phone", event.target.value)}
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone && <span className="fieldError">{errors.phone}</span>}
            </label>
            <label>
              Website, if you have one
              <input
                type="url"
                placeholder="https://example.com"
                value={lead.website}
                onChange={(event) => choose("website", event.target.value)}
              />
            </label>
          </div>
          <label className="messageField">
            Anything else I should know
            <textarea rows={4} value={lead.message} onChange={(event) => choose("message", event.target.value)} />
          </label>
        </fieldset>
      )}

      {status === "fallback" && (
        <div className="fallbackBox" role="status">
          <h4>One tap left, choose how to send</h4>
          <p>
            Your answers are ready. Send them by email or WhatsApp with one tap, the message is already written for you.
          </p>
          <div className="consentActions">
            <a
              className="primaryButton small"
              href={
                "mailto:" +
                EMAIL +
                "?subject=" +
                encodeURIComponent("Project enquiry, " + lead.segment) +
                "&body=" +
                encodeURIComponent(leadSummary())
              }
              onClick={() => confirmFallback("email")}
            >
              Send by email
            </a>
            <a
              className="quietButton dark small"
              href={WHATSAPP_URL + "?text=" + encodeURIComponent(leadSummary())}
              target="_blank"
              rel="noreferrer"
              onClick={() => confirmFallback("whatsapp")}
            >
              Send by WhatsApp
            </a>
          </div>
        </div>
      )}

      <div className="formActions">
        {step > 1 && (
          <button type="button" className="quietButton dark" onClick={goBack}>
            Back
          </button>
        )}
        <button type="submit" className="primaryButton" disabled={status === "sending"}>
          {step < 3 ? "Continue" : status === "sending" ? "Sending" : "Send my enquiry"}
        </button>
      </div>
      <p className="formNote">
        No spam, no obligation. Your details go to Ibrahim Khalil Ullah only, and the reply is specific to your segment,
        goal and budget.
      </p>
    </form>
  );
}
