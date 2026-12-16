import { useEffect } from "react";
import { articles, type Article } from "./articles";
import { track, trackContactClick, attributionParams } from "./analytics";
import {
  categories,
  categoryBySlug,
  landingBySlug,
  pillarBySlug,
  pillars,
  topicBySlug,
  topics,
  type Segment,
} from "./content";
import {
  AuthorBox,
  Breadcrumbs,
  EMAIL,
  LeadForm,
  SITE_URL,
  SubPageChrome,
  WHATSAPP_URL,
  breadcrumbSchema,
  usePageMeta,
} from "./components";

function articlePath(article: Article) {
  return "/blog/" + article.categorySlug + "/" + article.id;
}

function ArticleCard({ article }: { article: Article }) {
  const category = categoryBySlug(article.categorySlug);
  return (
    <article className="blogCard">
      <p className="eyebrow">
        {category?.name} · {article.date} · {article.readingTime}
      </p>
      <h3>
        <a href={articlePath(article)}>{article.title}</a>
      </h3>
      <p>{article.summary}</p>
      <p className="tagRow">
        {article.topicSlugs.map((slug) => {
          const topic = topicBySlug(slug);
          return topic ? (
            <a key={slug} href={"/blog/topic/" + slug}>
              {topic.name}
            </a>
          ) : null;
        })}
      </p>
      <a className="textLink dark" href={articlePath(article)}>
        Read the research
      </a>
    </article>
  );
}

export function BlogIndexPage() {
  const schema = {
    "@graph": [
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Ibrahim Khalil Ullah research blog",
        url: SITE_URL + "/blog",
        author: { "@id": SITE_URL + "/#person" },
        blogPost: articles.map((article) => ({
          "@type": "BlogPosting",
          headline: article.title,
          url: SITE_URL + articlePath(article),
          datePublished: article.datePublished,
        })),
      },
    ],
  };
  usePageMeta(
    "Blog and Research | Ibrahim Khalil Ullah",
    "Research by Ibrahim Khalil Ullah on SEO, AIO, AEO, GEO, Meta Ads, full stack development and video creative, organised by category and topic cluster.",
    "/blog",
    schema,
  );
  return (
    <SubPageChrome>
      <section className="section creamSection subHero">
        <div className="sectionInner">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
            ]}
          />
          <p className="eyebrow">Blog and research</p>
          <h1 className="pageTitle">Research, published by topic</h1>
          <p className="leadText">
            Every article here starts from live work, checks public evidence, and labels outlook as outlook. Categories
            hold the broad fields, topic pages hold the clusters, and pillar pages connect the research to services you
            can hire.
          </p>
          <div className="categoryGrid">
            {categories.map((category) => (
              <a key={category.slug} className="categoryCard" href={"/blog/" + category.slug}>
                <strong>{category.name}</strong>
                <span>{category.intro}</span>
                <span className="textLink dark">
                  {articles.filter((article) => article.categorySlug === category.slug).length} article
                  {articles.filter((article) => article.categorySlug === category.slug).length === 1 ? "" : "s"}{" "}
                  published
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="section lightSection">
        <div className="sectionInner">
          <p className="eyebrow">Latest research</p>
          <h2>Published articles</h2>
          <div className="blogGrid">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
          <h2 className="spacedHeading">Topic clusters</h2>
          <p className="tagRow large">
            {topics.map((topic) => (
              <a key={topic.slug} href={"/blog/topic/" + topic.slug}>
                {topic.name}
              </a>
            ))}
          </p>
        </div>
      </section>
    </SubPageChrome>
  );
}

export function CategoryPage({ slug }: { slug: string }) {
  const category = categoryBySlug(slug);
  const categoryArticles = articles.filter((article) => article.categorySlug === slug);
  const categoryTopics = topics.filter((topic) => topic.categorySlug === slug);
  const pillar = pillars.find((item) => item.categorySlugs.includes(slug));
  const schema = category
    ? breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: category.name, path: "/blog/" + category.slug },
      ])
    : undefined;
  usePageMeta(
    category ? category.name + " Research | Ibrahim Khalil Ullah" : "Blog | Ibrahim Khalil Ullah",
    category ? category.answer : "Research by Ibrahim Khalil Ullah.",
    "/blog/" + slug,
    schema,
  );
  if (!category) return <NotFoundPage />;
  return (
    <SubPageChrome>
      <section className="section creamSection subHero">
        <div className="sectionInner">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: category.name, path: "/blog/" + category.slug },
            ]}
          />
          <p className="eyebrow">Blog category</p>
          <h1 className="pageTitle">{category.name}</h1>
          <p className="leadText">{category.answer}</p>
          <p>{category.intro}</p>
          <p className="tagRow large">
            {categoryTopics.map((topic) => (
              <a key={topic.slug} href={"/blog/topic/" + topic.slug}>
                {topic.name}
              </a>
            ))}
          </p>
          {pillar && (
            <p>
              <a className="primaryButton small" href={"/services/" + pillar.slug}>
                See the {pillar.title}
              </a>
            </p>
          )}
        </div>
      </section>
      <section className="section lightSection">
        <div className="sectionInner">
          <h2>Articles in {category.name}</h2>
          {categoryArticles.length > 0 ? (
            <div className="blogGrid">
              {categoryArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="emptyState">
              <h3>Research in this category is being prepared</h3>
              <p>
                Nothing is published here yet, and nothing will be invented to fill the shelf. Read the latest research
                on the blog, or start a project enquiry and ask your question directly.
              </p>
              <p>
                <a className="primaryButton small" href="/blog">
                  Read published research
                </a>{" "}
                <a className="quietButton dark small" href="/start">
                  Ask a question
                </a>
              </p>
            </div>
          )}
          <AuthorBox />
        </div>
      </section>
    </SubPageChrome>
  );
}

export function TopicPage({ slug }: { slug: string }) {
  const topic = topicBySlug(slug);
  const category = topic ? categoryBySlug(topic.categorySlug) : undefined;
  const topicArticles = articles.filter((article) => article.topicSlugs.includes(slug));
  const schema =
    topic && category
      ? breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: category.name, path: "/blog/" + category.slug },
          { name: topic.name, path: "/blog/topic/" + topic.slug },
        ])
      : undefined;
  usePageMeta(
    topic ? topic.name + " | Ibrahim Khalil Ullah" : "Blog | Ibrahim Khalil Ullah",
    topic ? topic.intro : "Research by Ibrahim Khalil Ullah.",
    "/blog/topic/" + slug,
    schema,
  );
  if (!topic || !category) return <NotFoundPage />;
  const pillar = pillars.find((item) => item.categorySlugs.includes(category.slug));
  return (
    <SubPageChrome>
      <section className="section creamSection subHero">
        <div className="sectionInner">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: category.name, path: "/blog/" + category.slug },
              { name: topic.name, path: "/blog/topic/" + topic.slug },
            ]}
          />
          <p className="eyebrow">Topic cluster · {category.name}</p>
          <h1 className="pageTitle">{topic.name}</h1>
          <p className="leadText">{topic.intro}</p>
          {pillar && (
            <p>
              This topic supports the <a href={"/services/" + pillar.slug}>{pillar.title}</a> pillar page, where the
              service, proof and next step live together.
            </p>
          )}
        </div>
      </section>
      <section className="section lightSection">
        <div className="sectionInner">
          <h2>Research on {topic.name}</h2>
          {topicArticles.length > 0 ? (
            <div className="blogGrid">
              {topicArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="emptyState">
              <h3>First article in this cluster is in preparation</h3>
              <p>
                The cluster is mapped and the research is underway. Until it publishes, the category page and pillar
                page carry the current thinking, with no filler content.
              </p>
              <p>
                <a className="primaryButton small" href={"/blog/" + category.slug}>
                  Open the {category.name} category
                </a>
              </p>
            </div>
          )}
          <AuthorBox />
        </div>
      </section>
    </SubPageChrome>
  );
}

function renderInline(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a key={index} href={link[2]} target="_blank" rel="noreferrer">
          {link[1]}
        </a>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    return <span key={index}>{part}</span>;
  });
}

function ArticleBody({ body }: { body: string }) {
  const blocks = body.split(/\n\n+/).filter(Boolean);
  return (
    <div className="articleBody">
      {blocks.map((block, index) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("# ")) return null;
        if (trimmed.startsWith("## ")) return <h2 key={index}>{trimmed.slice(3)}</h2>;
        if (trimmed.startsWith("### ")) return <h3 key={index}>{trimmed.slice(4)}</h3>;
        if (/^\d+\.\s/m.test(trimmed) || trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
          const items = trimmed.split("\n").map((line) => line.replace(/^\d+\.\s/, "").replace(/^[*-]\s/, ""));
          return (
            <ul key={index}>
              {items.map((item, itemIndex) => (
                <li key={itemIndex}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        }
        return <p key={index}>{renderInline(trimmed)}</p>;
      })}
    </div>
  );
}

export function ArticlePage({ categorySlug, articleId }: { categorySlug: string; articleId: string }) {
  const article = articles.find((item) => item.id === articleId && item.categorySlug === categorySlug);
  const category = categoryBySlug(categorySlug);
  const schema = (() => {
    if (!article || !category) return undefined;
    return {
      "@graph": [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.summary,
          datePublished: article.datePublished,
          dateModified: article.datePublished,
          inLanguage: "en",
          author: { "@id": SITE_URL + "/#person" },
          publisher: { "@id": SITE_URL + "/#person" },
          mainEntityOfPage: SITE_URL + articlePath(article),
          articleSection: category.name,
          keywords: article.tags.join(", "),
        },
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: category.name, path: "/blog/" + category.slug },
          { name: article.title, path: articlePath(article) },
        ]),
      ],
    };
  })();
  usePageMeta(
    article ? article.title + " | Ibrahim Khalil Ullah" : "Blog | Ibrahim Khalil Ullah",
    article ? article.summary : "Research by Ibrahim Khalil Ullah.",
    article ? articlePath(article) : "/blog",
    schema,
  );
  useEffect(() => {
    if (article && category) {
      track("view_content", {
        content_type: "article",
        content_category: category.slug,
        segment: category.segment,
        article_id: article.id,
        ...attributionParams(),
      });
    }
  }, [article, category]);
  if (!article || !category) return <NotFoundPage />;
  const pillar = pillars.find((item) => item.categorySlugs.includes(category.slug));
  const related = articles.filter((item) => item.id !== article.id);
  return (
    <SubPageChrome>
      <section className="section creamSection subHero">
        <div className="sectionInner narrow">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: category.name, path: "/blog/" + category.slug },
              { name: article.title, path: articlePath(article) },
            ]}
          />
          <p className="eyebrow">
            {category.name} · {article.date} · {article.readingTime} read
          </p>
          <h1 className="pageTitle">{article.title}</h1>
          <p className="leadText">{article.summary}</p>
          <p className="tagRow">
            {article.topicSlugs.map((slug) => {
              const topic = topicBySlug(slug);
              return topic ? (
                <a key={slug} href={"/blog/topic/" + slug}>
                  {topic.name}
                </a>
              ) : null;
            })}
          </p>
        </div>
      </section>
      <section className="section lightSection">
        <div className="sectionInner narrow">
          <ArticleBody body={article.body} />
          <p>
            Also published on{" "}
            <a href={article.mediumUrl} target="_blank" rel="noreferrer">
              Medium
            </a>
            .
          </p>
          {pillar && (
            <div className="ctaBand">
              <h2>Want this thinking applied to your brand?</h2>
              <p>
                The {pillar.title} page explains the service, the proof and the next step, with a short funnel form that
                takes two minutes.
              </p>
              <p>
                <a className="primaryButton small" href={"/services/" + pillar.slug}>
                  See the service
                </a>{" "}
                <a className="quietButton dark small" href={"/start?segment=" + category.segment}>
                  Start a project
                </a>
              </p>
            </div>
          )}
          <AuthorBox />
          <h2 className="spacedHeading">More research</h2>
          <div className="blogGrid">
            {related.map((item) => (
              <ArticleCard key={item.id} article={item} />
            ))}
          </div>
        </div>
      </section>
    </SubPageChrome>
  );
}

export function PillarPage({ slug }: { slug: string }) {
  const pillar = pillarBySlug(slug);
  const clusterArticles = articles.filter((article) => pillar?.categorySlugs.includes(article.categorySlug));
  const schema = (() => {
    if (!pillar) return undefined;
    return {
      "@graph": [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: pillar.title,
          serviceType: pillar.keyword,
          provider: { "@id": SITE_URL + "/#service" },
          areaServed: ["Bangladesh", "Remote clients worldwide"],
          url: SITE_URL + "/services/" + pillar.slug,
          description: pillar.answer,
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: pillar.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        },
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" + pillar.slug },
          { name: pillar.title, path: "/services/" + pillar.slug },
        ]),
      ],
    };
  })();
  usePageMeta(
    pillar ? pillar.title + " | Ibrahim Khalil Ullah" : "Services | Ibrahim Khalil Ullah",
    pillar ? pillar.answer : "Services by Ibrahim Khalil Ullah.",
    "/services/" + slug,
    schema,
  );
  useEffect(() => {
    if (pillar) {
      track("view_content", {
        content_type: "pillar",
        content_category: pillar.segment,
        segment: pillar.segment,
        ...attributionParams(),
      });
    }
  }, [pillar]);
  if (!pillar) return <NotFoundPage />;
  return (
    <SubPageChrome>
      <section className="section darkSection subHero">
        <div className="sectionInner">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: pillar.title, path: "/services/" + pillar.slug },
            ]}
          />
          <p className="eyebrowGold">Pillar page · {pillar.keyword}</p>
          <h1 className="pageTitle light">{pillar.title}</h1>
          <p className="leadText light">{pillar.answer}</p>
          <p className="heroActions">
            <a className="primaryButton" href={"/start?segment=" + pillar.segment}>
              Start a project
            </a>
            <a
              className="quietButton"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackContactClick("whatsapp", pillar.segment)}
            >
              WhatsApp me
            </a>
          </p>
          <dl className="heroStats" aria-label="Proof points">
            <div>
              <dt>26 countries</dt>
              <dd>clients and teams, including the US and Canada</dd>
            </div>
            <div>
              <dt>Since 2020</dt>
              <dd>field experience from September 2020</dd>
            </div>
            <div>
              <dt>11 projects</dt>
              <dd>live work with public code</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="section creamSection">
        <div className="sectionInner twoColumn">
          <div>
            <p className="eyebrow">The short answer</p>
            <h2>How this service works</h2>
            <p>{pillar.intro}</p>
            <h3>What is included</h3>
            <ul className="checkList">
              {pillar.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Proof, not promises</p>
            <h2>Why trust this work</h2>
            <ul className="checkList">
              {pillar.proof.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Inspect the work on the <a href="/#projects">projects section</a>, including{" "}
              {pillar.projectNames.join(", ")}.
            </p>
          </div>
        </div>
      </section>
      <section className="section lightSection">
        <div className="sectionInner">
          <p className="eyebrow">Topic cluster</p>
          <h2>Research behind this service</h2>
          <p className="tagRow large">
            {pillar.categorySlugs.flatMap((categorySlug) =>
              topics
                .filter((topic) => topic.categorySlug === categorySlug)
                .map((topic) => (
                  <a key={topic.slug} href={"/blog/topic/" + topic.slug}>
                    {topic.name}
                  </a>
                )),
            )}
          </p>
          {clusterArticles.length > 0 && (
            <div className="blogGrid">
              {clusterArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
          <h2 className="spacedHeading">Clear answers</h2>
          <div className="faqList">
            {pillar.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
          <div className="ctaBand">
            <h2>Ready when you are</h2>
            <p>
              Two minutes in the funnel form, then a specific reply with scope, price guidance and honest next steps.
            </p>
            <p>
              <a className="primaryButton small" href={"/start?segment=" + pillar.segment}>
                Start a project
              </a>
            </p>
          </div>
          <AuthorBox />
        </div>
      </section>
    </SubPageChrome>
  );
}

export function LandingPage({ slug }: { slug: string }) {
  const landing = landingBySlug(slug);
  const pillar = landing ? pillarBySlug(landing.pillarSlug) : undefined;
  const schema = (() => {
    if (!landing) return undefined;
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      name: landing.title,
      serviceType: landing.keyword,
      provider: { "@id": SITE_URL + "/#service" },
      url: SITE_URL + "/landing/" + landing.slug,
      description: landing.promise,
    };
  })();
  usePageMeta(
    landing ? landing.title + " | Ibrahim Khalil Ullah" : "Ibrahim Khalil Ullah",
    landing ? landing.promise : "Ibrahim Khalil Ullah, full stack engineer and SEO specialist.",
    "/landing/" + slug,
    schema,
  );
  useEffect(() => {
    if (landing) {
      track("view_content", {
        content_type: "segment_landing",
        content_category: landing.segment,
        segment: landing.segment,
        ...attributionParams(),
      });
    }
  }, [landing]);
  if (!landing) return <NotFoundPage />;
  return (
    <SubPageChrome focus>
      <section className="section darkSection subHero landingHero">
        <div className="sectionInner twoColumn">
          <div>
            <p className="eyebrowGold">{landing.keyword}</p>
            <h1 className="pageTitle light">{landing.title}</h1>
            <p className="leadText light">{landing.promise}</p>
            <ul className="checkList light">
              {landing.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <dl className="heroStats" aria-label="Proof points">
              <div>
                <dt>26 countries</dt>
                <dd>clients and teams, including the US and Canada</dd>
              </div>
              <div>
                <dt>WishCare</dt>
                <dd>part time SEO Specialist today</dd>
              </div>
              <div>
                <dt>Since 2020</dt>
                <dd>SEO, ads and development proof</dd>
              </div>
            </dl>
            <p className="landingProof">
              Senior SEO Specialist at Growthx LLC before WishCare. Eleven live projects with public code. Google
              Analytics, Google Ads Search and HubSpot AEO certificates held. Based in Bangladesh, working remotely
              worldwide.
            </p>
          </div>
          <div id="funnel">
            <LeadForm presetSegment={landing.segment} />
          </div>
        </div>
      </section>
      <section className="section creamSection">
        <div className="sectionInner narrow">
          <h2>Why this page converts</h2>
          <p>
            The headline matches the ad you clicked, the proof sits beside the form, and there is one clear action. That
            relevance is what lowers cost per conversion on Google Ads and Meta, because the click, the page and the
            offer all say the same thing.
          </p>
          {pillar && (
            <p>
              Want the full picture first? Read the <a href={"/services/" + pillar.slug}>{pillar.title}</a> pillar page,
              then come back and send the enquiry.
            </p>
          )}
          <p>
            Prefer email? Write to{" "}
            <a href={"mailto:" + EMAIL} onClick={() => trackContactClick("email", landing.segment)}>
              {EMAIL}
            </a>
            . Available 24/7, I reply to messages quickly, at any time.
          </p>
        </div>
      </section>
    </SubPageChrome>
  );
}

export function StartPage({ segment }: { segment?: Segment }) {
  usePageMeta(
    "Start a Project | Ibrahim Khalil Ullah",
    "Tell Ibrahim Khalil Ullah your segment, goal, timeline and budget in a two minute funnel form, then receive a specific reply with scope and price guidance.",
    "/start",
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Start a project", path: "/start" },
    ]),
  );
  return (
    <SubPageChrome>
      <section className="section creamSection subHero">
        <div className="sectionInner twoColumn">
          <div>
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Start a project", path: "/start" },
              ]}
            />
            <p className="eyebrow">Project funnel</p>
            <h1 className="pageTitle">Start a project in two minutes</h1>
            <p className="leadText">
              Choose your segment, goal and timeline, then budget and contact details. The reply you receive is specific
              to your answers, with scope, price guidance and honest next steps.
            </p>
            <ul className="checkList">
              <li>Clients and teams across 26 countries, including the US and Canada</li>
              <li>Part time SEO Specialist at WishCare, previously Senior SEO Specialist at Growthx LLC</li>
              <li>Full stack engineering proof in eleven live projects with public code</li>
              <li>Available 24/7, I reply to messages quickly, at any time</li>
            </ul>
          </div>
          <LeadForm presetSegment={segment} />
        </div>
      </section>
    </SubPageChrome>
  );
}

export function NotFoundPage() {
  usePageMeta(
    "Page Not Found | Ibrahim Khalil Ullah",
    "That page does not exist. Open the blog, the services or the project funnel instead.",
    "/404",
  );
  return (
    <SubPageChrome>
      <section className="section creamSection subHero">
        <div className="sectionInner narrow">
          <p className="eyebrow">404</p>
          <h1 className="pageTitle">That page does not exist</h1>
          <p className="leadText">The link may be old. These routes are live and useful:</p>
          <p>
            <a className="primaryButton small" href="/blog">
              Read the blog
            </a>{" "}
            <a className="quietButton dark small" href="/start">
              Start a project
            </a>{" "}
            <a className="quietButton dark small" href="/">
              Go home
            </a>
          </p>
        </div>
      </section>
    </SubPageChrome>
  );
}
