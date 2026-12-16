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
