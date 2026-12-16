// Content checks for the blog, funnel and analytics system.
// Run with npm test. Fails loudly when structure and files drift apart.
import { readFileSync, existsSync } from "node:fs";

let failures = 0;
const check = (label, ok) => {
  console.log((ok ? "pass" : "FAIL") + "  " + label);
  if (!ok) failures += 1;
};

const sitemap = readFileSync("public/sitemap.xml", "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
check("sitemap lists at least 25 urls", urls.length >= 25);
for (const needed of ["/blog", "/start", "/services/seo-aio-aeo-geo", "/landing/meta-ads-lead-generation"]) {
  check("sitemap includes " + needed, urls.some((url) => url.endsWith(needed)));
}

const content = readFileSync("src/content.ts", "utf8");
for (const slug of ["seo", "aio-aeo-geo", "meta-ads", "full-stack-development", "video-creative"]) {
  check("category exists " + slug, content.includes('slug: "' + slug + '"'));
}

const analytics = readFileSync("src/analytics.ts", "utf8");
for (const eventName of ["page_view", "view_content", "form_start", "form_step", "generate_lead", "contact_click"]) {
  check("event wired " + eventName, analytics.includes(eventName));
}
check("no hardcoded GTM id", !/GTM-[A-Z0-9]{6,}/.test(analytics));
check("attribution captures gclid and fbclid", analytics.includes("gclid") && analytics.includes("fbclid"));

const llms = readFileSync("public/llms.txt", "utf8");
check("llms carries citation record", llms.includes("Bramonpara, Cumilla, Bangladesh, postal code 3500"));
check("llms carries phone", llms.includes("+8801728057536"));

const index = readFileSync("index.html", "utf8");
check("schema carries Bramonpara", index.includes("Bramonpara"));
check("schema carries postal code", index.includes('"postalCode": "3500"'));
check("schema sameAs LinkedIn", index.includes("linkedin.com/in/ibrahim-khalil-ullah"));
check("schema sameAs GitHub", index.includes("github.com/ibrahimkhalilullah0007"));

for (const file of ["ANALYTICS-SETUP.md", "KEYWORD-TOPIC-MAP.md", ".env.example", "api/lead.ts"]) {
  check("file exists " + file, existsSync(file));
}

if (failures > 0) {
  console.error(failures + " checks failed");
  process.exit(1);
}
console.log("All site checks passed");
