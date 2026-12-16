import searchAfterGoogle from "./articles/search-after-google-aio-aeo-geo.md?raw";
import paidSocial from "./articles/paid-social-creative-era-meta-ads.md?raw";
import developerAdvantage from "./articles/developer-advantage-technical-seo.md?raw";

export type Article = {
  id: string;
  title: string;
  summary: string;
  readingTime: string;
  date: string;
  tags: string[];
  categorySlug: string;
  topicSlugs: string[];
  datePublished: string;
  body: string;
  mediumUrl: string;
};

export const articles: Article[] = [
  {
    id: "search-after-google",
    title: "Search After Google: How AI Answers Are Rewriting the Click",
    summary:
      "AI Overviews, AEO and GEO are changing where discovery happens, which pages still earn visits, and what good SEO work looks like next.",
    readingTime: "6 minutes",
    date: "December 2026",
    tags: ["SEO", "AEO", "GEO", "AI Overviews", "EEAT"],
    categorySlug: "aio-aeo-geo",
    topicSlugs: ["ai-overviews", "answer-engine-optimisation", "generative-engine-optimisation"],
    datePublished: "2026-12-16",
    body: searchAfterGoogle,
    mediumUrl:
      "https://medium.com/@ibrahimkhalilullah9161/search-after-google-how-ai-answers-are-rewriting-the-click-f45c7ee85d6c",
  },
  {
    id: "paid-social-creative-era",
    title: "Paid Social in the Creative Era: Why Meta Ads Now Reward the Ad Itself",
    summary:
      "Video creative, clear hooks and a steady testing system now matter more than narrow targeting, and honest measurement matters more than a flattering dashboard.",
    readingTime: "7 minutes",
    date: "December 2026",
    tags: ["Meta Ads", "Paid Social", "Video Creative", "Creative Testing", "Marketing Measurement"],
    categorySlug: "meta-ads",
    topicSlugs: ["creative-testing", "conversion-tracking"],
    datePublished: "2026-12-16",
    body: paidSocial,
    mediumUrl:
      "https://medium.com/@ibrahimkhalilullah9161/paid-social-in-the-creative-era-why-meta-ads-now-reward-the-ad-itself-c8c50a0fb127",
  },
  {
    id: "developer-advantage",
    title: "The Developer Advantage in SEO: Why the Next Specialist Must Read Code",
    summary:
      "Technical SEO now sits where rendering, performance, structured data and the customer journey meet, and the specialist who reads code decides faster.",
    readingTime: "7 minutes",
    date: "December 2026",
    tags: ["Technical SEO", "Core Web Vitals", "Rendering", "Structured Data", "Customer Journey"],
    categorySlug: "full-stack-development",
    topicSlugs: ["technical-seo", "nextjs-and-typescript", "product-ux"],
    datePublished: "2026-12-16",
    body: developerAdvantage,
    mediumUrl:
      "https://medium.com/@ibrahimkhalilullah9161/the-developer-advantage-in-seo-why-the-next-specialist-must-read-code-a3329e5ef5af",
  },
];
