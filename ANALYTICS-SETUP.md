# Analytics Setup

Priority order agreed on 16 December 2026: Google Tag Manager and Google Analytics 4 first, Microsoft Clarity next, Meta Pixel route ready inside GTM but not blocking, because the Facebook asset situation is still being checked. No Facebook asset is created by this website code.

## How measurement is wired

1. Google Tag Manager is the single container route. The site loads GTM only when `VITE_GTM_ID` is set and the visitor accepts measurement cookies.
2. Google Analytics 4 runs as a tag inside GTM. The measurement ID also travels in the dataLayer as `ga_measurement_id`, so a GTM variable can read it.
3. The Meta Pixel runs as a tag inside GTM when its ID exists. The ID travels in the dataLayer as `meta_pixel_id`.
4. Microsoft Clarity loads directly when `VITE_CLARITY_ID` is set and consent is accepted. Segment and funnel events are sent as Clarity custom tags and events.
5. Google Ads conversion tracking runs inside GTM with a conversion linker tag and a conversion tag. The conversion ID and label live in `VITE_GOOGLE_ADS_CONVERSION_ID` and `VITE_GOOGLE_ADS_CONVERSION_LABEL` as reference values for the GTM tag setup. Enhanced conversions read email and phone from the form fields inside the tag, hashed by Google. This site never logs email or phone in plain text to analytics.
6. Nothing loads before consent. Events still enter the dataLayer so the funnel shape is testable in GTM preview mode, and tags must respect the consent state before sending.

## Where each ID goes

Set these in Vercel, project settings, Environment Variables, then redeploy. Names are also listed in `.env.example`.

1. `VITE_GTM_ID`: GTM container ID, looks like GTM followed by letters and numbers. Needed from Ibrahim, create the container at tagmanager.google.com with his Gmail.
2. `VITE_GA_ID`: GA4 measurement ID, starts with G. Needed from Ibrahim, create the GA4 property at analytics.google.com and add a web data stream for ibrahimkhalilullah.vercel.app.
3. `VITE_CLARITY_ID`: Microsoft Clarity project ID. Needed from Ibrahim, create the project at clarity.microsoft.com, free.
4. `VITE_META_PIXEL_ID`: Meta Pixel ID, numbers only. Needed later, after Ibrahim checks what Facebook assets exist. Do not create anything until he confirms.
5. `VITE_GOOGLE_ADS_CONVERSION_ID` and `VITE_GOOGLE_ADS_CONVERSION_LABEL`: from Google Ads, goals, conversions, website conversion action. Needed when ads start.
6. `RESEND_API_KEY`: server only, free Resend key so funnel leads arrive by email automatically. Without it, the form offers one tap email and WhatsApp sending, so leads still arrive.

## GTM container build, tag by tag

1. Consent mode: default denied for advertising, analytics granted only after the site pushes the consent update event.
2. GA4 configuration tag with the measurement ID, trigger on page_view.
3. GA4 event tags for view_content, form_start, form_step, generate_lead and contact_click, reading segment, goal, timeline, budget, channel and the UTM and click ID parameters from dataLayer variables.
4. Conversion linker tag on all pages, so gclid survives to the conversion.
5. Google Ads conversion tag on generate_lead, with enhanced conversions enabled and email and phone read from the form.
6. Meta Pixel base tag on page_view when the Pixel ID exists, then standard events: ViewContent on view_content with content category as the segment, Lead on generate_lead with segment, budget and timeline, Contact on contact_click.
7. Mark generate_lead as a key event in GA4, and import it into Google Ads or use the direct conversion tag, not both for the same action.

## Events the site sends

1. `page_view`: every route, with page path, page title and attribution parameters.
2. `view_content`: pillar pages, segment landing pages and articles, with content type, content category and segment.
3. `form_start`: first funnel interaction, with segment.
4. `form_step`: each completed step, with segment, step number, goal and timeline.
5. `generate_lead`: funnel success, with segment, goal, timeline, budget, method and full attribution.
6. `contact_click`: WhatsApp, email and phone clicks, with channel and segment.

## Attribution

UTM parameters and the gclid and fbclid click IDs are captured on landing, kept for the session, and attached to funnel events and the lead submission. That gives segment, campaign and keyword level reporting in GA4, Google Ads and Meta once the IDs above are pasted in.

## Event level debugging

Add `?debug=1` to any page address, or run the site in development mode. Every dataLayer push then logs to the browser console as a structured `[analytics]` entry with the event name and all parameters, and collects in `window.__analyticsEvents` for inspection. Microsoft Clarity stays in the stack and receives the same event names plus a segment custom tag once consent is accepted and its project ID is set.

Conversion safety rules built into the funnel:

1. `generate_lead` fires only after a real success, an API delivery or a confirmed one tap email or WhatsApp send.
2. It never fires on page load and never after failed validation.
3. A session guard blocks duplicate lead events on refresh or double submit, and the submit button locks while sending.

## Events verification checklist

| Event | Trigger | Parameters | Verify in GTM preview | Verify in GA4 DebugView | Verify in Meta Events Manager | Verify in Clarity |
| --- | --- | --- | --- | --- | --- | --- |
| page_view | Every route load | page_path, page_title, UTM and click IDs | Custom event page_view in the preview timeline | page_view with page_location | PageView test event | Session recording page list |
| view_content | Pillar, landing and article pages | content_type, content_category, segment | Custom event view_content | view_content with content_category | ViewContent with content category as segment | Custom tag segment on the session |
| form_start | First funnel interaction | segment, attribution | Custom event form_start | form_start with segment | Custom event if mapped | Event filter form_start |
| form_step | Each completed funnel step | segment, step_completed, goal, timeline | Custom event form_step | form_step with step_completed | Custom event if mapped | Event filter form_step |
| generate_lead | Real funnel success only, once | segment, goal, timeline, budget, method, attribution | Custom event generate_lead, check it appears once | generate_lead marked as key event | Lead with segment, budget, timeline | Event filter generate_lead, segment tag |
| contact_click | WhatsApp, email, phone clicks | channel, segment | Custom event contact_click | contact_click with channel | Contact standard event | Event filter contact_click |

How to run the check, in order:

1. Open the landing page with `?debug=1` plus test UTM values, for example `?debug=1&utm_source=test&utm_medium=cpc&utm_campaign=check&gclid=test123`.
2. Accept measurement cookies, open the console, confirm page_view and view_content log with attribution attached.
3. Complete the funnel with test details, confirm form_start, two form_step entries, then exactly one generate_lead.
4. Refresh and resubmit, confirm the duplicate guard blocks a second generate_lead in the console.
5. Repeat inside GTM preview, then GA4 DebugView, then Meta test events once the Pixel exists, then Clarity filters once its ID is set.

## Lead data fields

Every funnel submission carries the fields below. Verify them in the console with `?debug=1`, in GTM preview on the generate_lead event, in GA4 DebugView event parameters, in Meta Events Manager test events once the Pixel exists, and in Clarity session filters.

| Field | Captured where | Sent where |
| --- | --- | --- |
| lead_id | Generated at submission in the browser | Lead submission, email subject and body, generate_lead event, success screen, Meta Pixel event_id, Clarity custom user ID |
| submitted_at | Generated at submission, ISO format with timezone offset | Lead submission, generate_lead event, success screen |
| gclid | Landing page address, kept for the session | generate_lead parameters, lead submission attribution |
| fbclid | Landing page address, kept for the session | generate_lead parameters, lead submission attribution |
| msclkid | Landing page address, kept for the session | generate_lead parameters, lead submission attribution |
| utm_source, utm_medium, utm_campaign, utm_term, utm_content | Landing page address, kept for the session | Every funnel event, lead submission attribution |
| segment, goal, timeline, budget | Funnel steps 1 to 3 | generate_lead parameters, Meta Lead custom parameters with segment as content category, Clarity tags, lead submission |
| landing_page | First page of the session | Every funnel event, lead submission attribution |
| referrer | Browser referrer on landing | generate_lead parameters, lead submission attribution |
| device_type | Browser user agent, mobile or desktop | generate_lead parameters, lead submission attribution |
| user_properties segment_interest | Funnel segment choice | generate_lead event for GA4 user properties through GTM |

Privacy rules: email and phone go only to the lead submission and, for advanced matching, to the Meta Pixel tag through GTM variables. They are never written to the dataLayer, never stored in plain text in site code, and never logged. Clarity receives the Lead ID, segment, funnel step reached, budget range and lead submitted yes or no as custom tags, so recordings filter by segment and conversion without personal data.
