# Growth System

Built 16 December 2026 for the business growth of Ibrahim Khalil Ullah. The whole system stands on three pillars: Measurement, Optimization, and Customer Relationship Management. The customer life cycle runs through all three.

## 1. Measurement

1. Google Tag Manager is the single container route. GA4 and the Meta Pixel run as tags inside it. Microsoft Clarity loads directly. Nothing loads before consent.
2. Priority order: GTM and GA4 first, Clarity next, Meta Pixel route ready but not blocking, because the Facebook asset situation is still being checked. No Facebook asset is created by this code.
3. Events: page_view, view_content, form_start, form_step, generate_lead, contact_click. Each carries segment and attribution parameters.
4. Event level debugging: add `?debug=1` to any address and every dataLayer push logs to the console with parameters, collected in `window.__analyticsEvents`.
5. Lead identity: a unique Lead ID and ISO timestamp with timezone are generated at submission. The Lead ID is the Meta Pixel event_id for deduplication, the Clarity custom user ID, and the reference the client quotes from the success screen.
6. Click IDs and attribution: gclid, fbclid, msclkid, utm_source, utm_medium, utm_campaign, utm_term, utm_content, landing page, referrer and device type are captured on landing, kept for the session, and attached to funnel events and the lead submission.
7. Segment reporting: segment, goal, timeline and budget ride on generate_lead, with segment_interest as a GA4 user property, so reporting splits cleanly by segment, campaign and keyword.
8. Verification checklist: full table in ANALYTICS-SETUP.md covering trigger, parameters, and where to verify in GTM preview, GA4 DebugView, Meta Events Manager test events and Clarity.
9. Conversion safety: generate_lead fires once only, after real success, never on page load or failed validation, with a session guard against refresh and double submit duplicates.
10. Privacy: email and phone go only to the lead submission and to advanced matching through GTM variables. They are never written to the dataLayer or logged.

## 2. Optimization

1. Segment landing pages with ad message match: headline and first screen repeat the ad promise per segment, proof beside the form, one conversion action, segment preset in the funnel, no competing links. This is the Quality Score and relevance lever that lowers cost per conversion on Google Ads and Meta.
2. Funnel conversion rate levers: three short steps, visible progress, option cards instead of typing, budget before contact details, inline errors that say how to fix, success state that says what happens next, mobile first layout.
3. Remarketing audiences, built in Google Ads and Meta once tags collect data: segment landing viewers, form starters, form abandoners, blog readers by category, pillar viewers, converted leads excluded from prospecting. Definitions and windows are in KEYWORD-TOPIC-MAP.md.
4. Keyword and topic mapping: primary keyword, intent, page, cluster articles and internal links per page, in KEYWORD-TOPIC-MAP.md. No invented search volumes.
5. Pillar and blog internal linking: pillar pages link topic clusters and research, articles link topics, pillar and funnel with segment preset, category and topic pages link up and across. Sitemap carries 29 URLs.
6. Competitor beating notes per segment, strategy from real proof only, no invented competitor data or prices, in KEYWORD-TOPIC-MAP.md.

### Weekly optimisation routine

Run once a week, same day, about one hour.

1. GA4 check: sessions and generate_lead by segment, landing page and campaign. Threshold: a segment landing page below 5 percent visitor to lead conversion over at least 100 sessions triggers a headline and proof test first.
2. GA4 funnel check: form_start to form_step to generate_lead drop off per step. Threshold: more than 40 percent loss at one step triggers simplifying that step first.
3. Clarity check: rage clicks, dead clicks and quick backs on landing pages, recordings filtered by segment and lead_submitted. Threshold: the same element collecting rage clicks in 3 or more sessions triggers a fix before any new test.
4. Search check: Search Console queries for pillar and blog pages. Threshold: a query with impressions but click through rate under 2 percent triggers a title and answer first opening rewrite.
5. Ads check: cost per lead by segment and keyword. Threshold: a keyword spending twice the segment average cost per lead with zero leads pauses for review.
6. Test first per segment: SEO segment tests proof order, Meta Ads segment tests the promise headline, Development segment tests project proof beside the form, Video segment tests the sample offer line. One test at a time per segment, judged on generate_lead, never on clicks alone.

## 3. Customer Relationship Management

### How leads arrive today

The funnel posts to `/api/lead`. With a free Resend key set in Vercel, the lead is emailed to ibrahimkhalilullah9161@gmail.com automatically, Lead ID in the subject. Without that key, the form offers one tap email or WhatsApp sending with the full message written, Lead ID included. Leads are not stored in any database by this build, and no CRM account exists or was created. The inbox is the record until he chooses a free CRM or spreadsheet.

### Lead record, exact columns

Paste these columns into a spreadsheet, one row per lead, or import the same columns into any free CRM later:

1. lead_id
2. submitted_at
3. stage
4. segment
5. goal
6. timeline
7. budget_range
8. name
9. email
10. phone_whatsapp
11. website
12. message
13. utm_source
14. utm_medium
15. utm_campaign
16. utm_term
17. utm_content
18. gclid
19. fbclid
20. msclkid
21. landing_page
22. referrer
23. device_type
24. first_reply_at
25. next_follow_up_at
26. notes

### Lead stages

1. New: enquiry received, not yet answered.
2. Contacted: first reply sent.
3. Qualified: goal, timeline and budget confirmed as a real fit.
4. Proposal sent: scope and price shared in writing.
5. Won: work agreed and started.
6. Lost: no fit, no reply after the sequence, or chose another provider. Record the reason in notes.

### Follow up sequence

1. First reply within one business day, sooner when possible. Specific to segment, goal and budget, with honest next steps and price guidance. Quote the Lead ID.
2. Reminder on day 3 if no answer: one short message, one useful observation about their site or campaign, no pressure.
3. Value message on day 7: a relevant research article from the blog plus a clear invitation to a short call.
4. Closing message on day 14: polite close, door left open, stage moves to lost if still silent.
5. Every touch updates stage, first_reply_at, next_follow_up_at and notes in the sheet.

### Duplicate detection and privacy

1. A lead is a duplicate when email or phone matches an existing row and the segment matches. Keep the newest Lead ID, merge notes, never delete the original record silently.
2. Lead data belongs to Ibrahim Khalil Ullah only. It is never sold, shared or added to any list without the client asking. Analytics receives segment and attribution only, never email or phone in plain text.

## Customer life cycle map

| Stage | Page or asset | Measurement event | Optimisation lever | CRM action or stage | Status |
| --- | --- | --- | --- | --- | --- |
| Awareness | Blog categories and topics, pillar pages, future ads | page_view, view_content by category | Answer first content, entity SEO, topic clusters | No lead yet, remarketing audience by category | Live now, ads switch on later |
| Consideration | Segment landing pages, proof, eleven live projects | view_content with segment, contact_click | Ad message match, proof beside the form | Remarketing audience per segment | Live now |
| Conversion | Funnel form at /start and on landing pages, Lead ID issued | form_start, form_step, generate_lead once | Three steps, progress, budget before contact | Stage new, row created from the lead email | Live now |
| Onboarding | First reply, discovery call, written proposal | contact_click, reply tracked in the sheet | Reply within one business day, specific scope | Stages contacted, qualified, proposal sent | Process live, he runs it |
| Delivery | Project updates by email and WhatsApp | Milestones noted in the sheet | Clear weekly update, one next step named | Stage won, notes carry delivery state | Future step, per client |
| Retention | Results reporting, repeat services across segments | Repeat generate_lead with same email flagged | Monthly plain report, next segment offer | Stage won, follow up date set monthly | Future step, after first clients |
| Advocacy | Testimonial and referral ask, real ones only | Referral source noted in utm or notes | Ask after a delivered result, never invent | Notes record permission and exact words | Future step, only with real results |

Switch on order for growth work: first paste GTM and GA4 IDs and verify events, then Clarity ID, then the free Resend key for automatic lead email, then Meta Pixel after the Facebook asset check, then ads to segment landings, then remarketing audiences, then a free CRM import when lead volume earns it.
