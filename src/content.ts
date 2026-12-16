// Site structure data: blog categories, topic clusters, pillar pages and
// segment landing pages. One source of truth, so navigation, breadcrumbs,
// internal links, the sitemap and llms.txt all describe the same site.

export type Segment = "seo-aio-aeo-geo" | "meta-ads" | "full-stack-development" | "video-ad-creative" | "other";

export type Category = {
  slug: string;
  name: string;
  segment: Segment;
  intro: string;
  answer: string;
};

export const categories: Category[] = [
  {
    slug: "seo",
    name: "SEO",
    segment: "seo-aio-aeo-geo",
    intro:
      "Technical SEO, semantic SEO, entity SEO and outreach link building, written from live client work and checked against public evidence.",
    answer:
      "This category collects Ibrahim Khalil Ullah research on earning search visibility that survives algorithm change, from crawl and rendering fixes to topic clusters that compound.",
  },
  {
    slug: "aio-aeo-geo",
    name: "AIO, AEO and GEO",
    segment: "seo-aio-aeo-geo",
    intro:
      "How AI Overviews, answer engines and generative engines choose what to cite, and how a brand earns its place inside the answer.",
    answer:
      "This category explains answer first content, entity signals and citation building, so pages are named inside AI answers and still earn the clicks that carry intent.",
  },
  {
    slug: "meta-ads",
    name: "Meta Ads",
    segment: "meta-ads",
    intro:
      "Paid social in the creative era. Hooks, video creative, testing systems and honest measurement across Facebook and Instagram campaigns.",
    answer:
      "This category covers Meta Ads work where the ad itself does the targeting, with clear hooks, steady creative testing and conversion tracking that tells the truth.",
  },
  {
    slug: "full-stack-development",
    name: "Full Stack Development",
    segment: "full-stack-development",
    intro:
      "Complete web products with Next.js, TypeScript, React, Node.js and MongoDB, plus the technical SEO decisions developers own.",
    answer:
      "This category shows how Ibrahim Khalil Ullah builds products end to end, and why reading code makes search work faster and safer.",
  },
  {
    slug: "video-creative",
    name: "Video Creative",
    segment: "video-ad-creative",
    intro:
      "Bengali storytelling video ad creative for healthcare and local brands, built scene by scene for Meta campaigns.",
    answer:
      "This category covers emotional storytelling ads where the patient story carries the message and every scene earns its seconds.",
  },
];

export type Topic = {
  slug: string;
  name: string;
  categorySlug: string;
  intro: string;
};

export const topics: Topic[] = [
  {
    slug: "technical-seo",
    name: "Technical SEO",
    categorySlug: "seo",
    intro: "Crawling, indexing, rendering, structured data and Core Web Vitals, fixed at the code level.",
  },
  {
    slug: "semantic-and-entity-seo",
    name: "Semantic SEO and Entity SEO",
    categorySlug: "seo",
    intro: "Topic clusters, entities and meaning, so search systems understand who you are and what you own.",
  },
  {
    slug: "outreach-link-building",
    name: "Outreach Link Building",
    categorySlug: "seo",
    intro: "Earned links through real outreach, the craft Ibrahim Khalil Ullah has practised since September 2020.",
  },
  {
    slug: "ai-overviews",
    name: "AI Overviews",
    categorySlug: "aio-aeo-geo",
    intro: "What AI Overviews do to clicks, and which pages still earn visits when the answer sits on top.",
  },
  {
    slug: "answer-engine-optimisation",
    name: "Answer Engine Optimisation",
    categorySlug: "aio-aeo-geo",
    intro: "Answer first passages, clear headings and FAQ structure that answer engines can lift with confidence.",
  },
  {
    slug: "generative-engine-optimisation",
    name: "Generative Engine Optimisation",
    categorySlug: "aio-aeo-geo",
    intro: "Evidence, citations and reputation that make generative systems name your brand inside written answers.",
  },
  {
    slug: "creative-testing",
    name: "Creative Testing",
    categorySlug: "meta-ads",
    intro: "A steady testing system for hooks, angles and formats, judged on qualified leads rather than cheap clicks.",
  },
  {
    slug: "conversion-tracking",
    name: "Conversion Tracking",
    categorySlug: "meta-ads",
    intro: "Pixel and server events that separate a purchase with value from a delivered order worth optimising for.",
  },
  {
    slug: "nextjs-and-typescript",
    name: "Next.js and TypeScript",
    categorySlug: "full-stack-development",
    intro: "Static pages, incremental regeneration, server rendering and streaming, chosen page by page on purpose.",
  },
  {
    slug: "product-ux",
    name: "Product UX",
    categorySlug: "full-stack-development",
    intro: "Clear main actions, visible progress, inline errors and empty states that say what to do next.",
  },
  {
    slug: "healthcare-storytelling-ads",
    name: "Healthcare Storytelling Ads",
    categorySlug: "video-creative",
    intro: "Patient stories told with care, off screen narration and end cards that make the next step obvious.",
  },
];

export type Pillar = {
  slug: string;
  segment: Segment;
  title: string;
  keyword: string;
  answer: string;
  intro: string;
  includes: string[];
  proof: string[];
  faqs: { question: string; answer: string }[];
  categorySlugs: string[];
  projectNames: string[];
};

export const pillars: Pillar[] = [
  {
    slug: "seo-aio-aeo-geo",
    segment: "seo-aio-aeo-geo",
    title: "SEO, AIO, AEO and GEO Services",
    keyword: "SEO specialist for AI search visibility",
    answer:
      "Ibrahim Khalil Ullah helps brands get found in Google results and inside AI answers, combining technical SEO, semantic and entity SEO, answer first content and outreach link building in one calm system.",
    intro:
      "Search now happens in two places at once. People still scan Google results, and they also read answers written by AI systems. Winning only one of those places leaves money on the table. This pillar page explains how the work fits together, what proof stands behind it, and which research articles go deeper on each part.",
    includes: [
      "Technical SEO audit covering crawling, indexing, rendering, structured data and Core Web Vitals",
      "Semantic SEO and entity SEO, with topic clusters mapped to search intent stage by stage",
      "AIO, AEO and GEO optimisation, answer first passages, FAQ structure and citation building",
      "Outreach link building earned through real relationships, practised since September 2020",
      "Measurement in Google Analytics and Search Console, reported plainly with next actions",
    ],
    proof: [
      "Part time SEO Specialist at WishCare today, running on page and off page SEO with Meta Ads and Google Ads",
      "Senior SEO Specialist at Growthx LLC from March 2025 to August 2025",
      "Outreach Specialist at Giant Marketer from September 2020 to August 2021",
      "Google Analytics, HubSpot AEO and HubSpot Content Marketing certificates held",
      "Clients and teams across 26 countries, including the US and Canada",
    ],
    faqs: [
      {
        question: "What is the difference between SEO, AEO and GEO?",
        answer:
          "SEO earns a page its place in search results. AEO shapes content so one passage can be lifted as a direct answer. GEO builds the evidence and reputation that make AI systems name and cite your brand inside written answers. The three share one foundation, clear entities, honest content and technical health.",
      },
      {
        question: "How soon will SEO work show results?",
        answer:
          "Technical fixes can move crawling and indexing within weeks. Content clusters and earned links compound over months. Anyone promising page one in days is selling risk, so this work reports leading signals early and revenue signals honestly.",
      },
      {
        question: "Do you work with clients outside Bangladesh?",
        answer:
          "Yes. Ibrahim Khalil Ullah is based in Bangladesh and works remotely with clients and teams across 26 countries, including the US and Canada. Calls and reporting run in clear written English, with fast replies at any time.",
      },
    ],
    categorySlugs: ["seo", "aio-aeo-geo"],
    projectNames: ["AI SEO Content Assistant", "SEO Audit Dashboard", "Outreach Tracker", "Analytics Dashboard"],
  },
  {
    slug: "meta-ads",
    segment: "meta-ads",
    title: "Meta Ads and Paid Social Services",
    keyword: "Meta Ads specialist for lead generation",
    answer:
      "Ibrahim Khalil Ullah runs Meta Ads where the creative does the targeting, with clear hooks, steady testing and conversion tracking that separates real orders from flattering numbers.",
    intro:
      "Broad targeting and strong creative now beat narrow audiences and weak ads. This pillar page explains the system behind the campaigns, how measurement stays honest, and which research goes deeper on creative testing and tracking.",
    includes: [
      "Campaign structure for Facebook and Instagram, built around one clear offer per ad set",
      "Creative testing system covering hooks, angles, formats and landing page match",
      "Conversion tracking with the Meta Pixel and server events, purchase value and qualified lead separated",
      "Landing page and funnel review, so paid clicks land on a page that can convert them",
      "Plain reporting on cost per qualified lead, with the next test named every week",
    ],
    proof: [
      "Runs Meta Ads and Google Ads at WishCare today, alongside on page and off page SEO",
      "Bengali healthcare video ad creative for clinic campaigns, story first and scene by scene",
      "Google Ads Search certificate held, with campaign work across 26 countries",
      "Meta Ads Campaign Planner built and published as open proof of planning craft",
    ],
    faqs: [
      {
        question: "What budget does Meta Ads need to start?",
        answer:
          "A test budget should buy enough conversions to judge one creative angle at a time. The exact figure depends on your market and order value, so the first call sets a test plan with a clear stop rule before any money moves.",
      },
      {
        question: "Do you also make the ad creative?",
        answer:
          "Yes. Video ad creative is part of the service, from hook and story to sound design and end card. Bengali storytelling ads for healthcare brands are a speciality, and English creative is available for international campaigns.",
      },
      {
        question: "How do you measure success?",
        answer:
          "On qualified leads and delivered orders with value, not on cheap clicks. Tracking separates a purchase event from a confirmed delivery, so optimisation follows money rather than vanity metrics.",
      },
    ],
    categorySlugs: ["meta-ads", "video-creative"],
    projectNames: ["Meta Ads Campaign Planner", "Analytics Dashboard", "URL Shortener Analytics"],
  },
  {
    slug: "full-stack-development",
    segment: "full-stack-development",
    title: "Full Stack Web Development Services",
    keyword: "full stack developer Next.js TypeScript",
    answer:
      "Ibrahim Khalil Ullah builds complete web products with Next.js, TypeScript, React, Node.js and MongoDB, with search visibility and conversion designed in from the first screen.",
    intro:
      "A product that works but cannot be found is half a product. This pillar page explains the engineering approach, the proof you can inspect today, and how development and SEO decisions support each other instead of fighting.",
    includes: [
      "Complete product builds, from data model and API to interface, forms and admin views",
      "Next.js rendering chosen page by page, static, incremental regeneration, server rendered or streaming",
      "Technical SEO built in, metadata, structured data, sitemap, performance and semantic HTML",
      "Conversion ready funnels, multi step forms with progress, validation and measured events",
      "Analytics wiring through Google Tag Manager, GA4, Meta Pixel and Microsoft Clarity",
    ],
    proof: [
      "Software Engineer Intern, full stack, with Prayers Connect, a New York remote team, January 2024 to February 2025",
      "B.Sc. in Computer Science and Engineering, Britannia University, completed in 2020",
      "Eleven live projects with public code on GitHub, sample data labelled as sample",
      "AI features with LLM and LangChain, including a live AI SEO Content Assistant",
    ],
    faqs: [
      {
        question: "What stack do you build with?",
        answer:
          "Next.js and TypeScript on the front, Node.js and Express APIs, MongoDB for data, deployed on Vercel. Dashboard style tools use React and TypeScript with Vite where that fits better, and the choice is explained before work starts.",
      },
      {
        question: "Can you improve an existing website instead of rebuilding?",
        answer:
          "Yes. Audits come first, then the smallest change that moves the result, whether that is rendering, performance, structured data or the funnel form. Rebuilds are recommended only when the evidence supports them.",
      },
      {
        question: "How do projects start?",
        answer:
          "With the short funnel form on this site. You choose the segment, goal, timeline and budget range, then Ibrahim replies with honest next steps, scope and price before any commitment.",
      },
    ],
    categorySlugs: ["full-stack-development", "seo"],
    projectNames: [
      "AI SEO Content Assistant",
      "Clinic Appointment Booking",
      "Commerce Storefront",
      "Outreach Tracker",
      "Invoice Generator",
    ],
  },
];

export type Landing = {
  slug: string;
  segment: Segment;
  title: string;
  keyword: string;
  promise: string;
  points: string[];
  pillarSlug: string;
};

export const landings: Landing[] = [
  {
    slug: "seo-audit-and-growth",
    segment: "seo-aio-aeo-geo",
    title: "Get Found in Google and AI Answers",
    keyword: "technical SEO audit service",
    promise:
      "One audit, one clear plan, then steady work across technical SEO, content clusters and earned links, measured in plain language.",
    points: [
      "Technical audit with fixes ranked by revenue impact",
      "Topic cluster map for SEO, AIO, AEO and GEO",
      "Monthly reporting you can act on without a translator",
    ],
    pillarSlug: "seo-aio-aeo-geo",
  },
  {
    slug: "meta-ads-lead-generation",
    segment: "meta-ads",
    title: "Meta Ads That Bring Qualified Leads",
    keyword: "Meta Ads lead generation service",
    promise:
      "Creative first campaigns with honest tracking, so every taka or dollar of spend is judged on qualified leads and delivered orders.",
    points: [
      "Hook and angle testing system from week one",
      "Pixel and server tracking set up correctly",
      "Landing page review included before spend scales",
    ],
    pillarSlug: "meta-ads",
  },
  {
    slug: "full-stack-product-build",
    segment: "full-stack-development",
    title: "A Complete Product, Built to Be Found",
    keyword: "hire full stack developer Next.js",
    promise:
      "Next.js and TypeScript product builds with technical SEO, analytics and a conversion funnel designed in from the first screen.",
    points: [
      "Eleven live projects with public code to inspect",
      "Forms, payments ready flows and admin views included",
      "GA4, Meta Pixel and Clarity wired through Tag Manager",
    ],
    pillarSlug: "full-stack-development",
  },
  {
    slug: "video-ad-creative",
    segment: "video-ad-creative",
    title: "Video Ads People Remember",
    keyword: "Bengali video ad creative service",
    promise:
      "Emotional storytelling video ads for healthcare and local brands, built scene by scene for Meta campaigns that need trust before clicks.",
    points: [
      "Patient story structure with off screen narration",
      "Sound design and end card with a clear next step",
      "Samples shared privately on request",
    ],
    pillarSlug: "meta-ads",
  },
];

export const segmentOptions: { value: Segment; label: string; hint: string }[] = [
  { value: "seo-aio-aeo-geo", label: "SEO and AIO, AEO, GEO", hint: "Get found in Google and AI answers" },
  { value: "meta-ads", label: "Meta Ads", hint: "Facebook and Instagram campaigns that convert" },
  { value: "full-stack-development", label: "Full Stack Development", hint: "A complete product, built to be found" },
  { value: "video-ad-creative", label: "Video Ad Creative", hint: "Storytelling ads people remember" },
  { value: "other", label: "Other", hint: "Something else, tell me in your words" },
];

export function categoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function topicBySlug(slug: string) {
  return topics.find((topic) => topic.slug === slug);
}

export function pillarBySlug(slug: string) {
  return pillars.find((pillar) => pillar.slug === slug);
}

export function landingBySlug(slug: string) {
  return landings.find((landing) => landing.slug === slug);
}
