// Lead endpoint. When RESEND_API_KEY is set in Vercel, the enquiry is emailed
// to Ibrahim straight away. Without it, the endpoint answers delivered false
// and the form offers one tap email and WhatsApp sending with the message
// already written, so no lead is ever lost and nothing paid is required.

type LeadBody = {
  segment?: string;
  goal?: string;
  timeline?: string;
  budget?: string;
  name?: string;
  email?: string;
  phone?: string;
  website?: string;
  message?: string;
  lead_id?: string;
  submitted_at?: string;
  attribution?: Record<string, string>;
};

function clean(value: unknown, max = 500): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return Response.json({ delivered: false, error: "Method not allowed" }, { status: 405 });
  }
  let body: LeadBody;
  try {
    body = (await request.json()) as LeadBody;
  } catch {
    return Response.json({ delivered: false, error: "Invalid body" }, { status: 400 });
  }

  const lead = {
    segment: clean(body.segment, 80),
    goal: clean(body.goal, 120),
    timeline: clean(body.timeline, 80),
    budget: clean(body.budget, 80),
    name: clean(body.name, 120),
    email: clean(body.email, 160),
    phone: clean(body.phone, 40),
    website: clean(body.website, 200),
    message: clean(body.message, 2000),
  };
  if (!lead.segment || !lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return Response.json({ delivered: false, error: "Missing required fields" }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL || "ibrahimkhalilullah9161@gmail.com";
  const from = process.env.LEAD_FROM_EMAIL || "Portfolio Funnel <onboarding@resend.dev>";
  if (!apiKey) {
    return Response.json({ delivered: false, reason: "email_not_configured" });
  }

  const attribution = body.attribution || {};
  const lines = [
    "New project enquiry from the website funnel.",
    "Lead ID: " + clean(body.lead_id, 80),
    "Submitted at: " + clean(body.submitted_at, 40),
    "Segment: " + lead.segment,
    "Goal: " + lead.goal,
    "Timeline: " + lead.timeline,
    "Budget: " + lead.budget,
    "Name: " + lead.name,
    "Email: " + lead.email,
    "WhatsApp or phone: " + lead.phone,
    lead.website ? "Website: " + lead.website : "",
    lead.message ? "Message: " + lead.message : "",
    "Attribution: " + JSON.stringify(attribution),
  ].filter(Boolean);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: lead.email,
      subject: "Project enquiry, " + lead.segment + ", " + lead.name + ", " + clean(body.lead_id, 80),
      text: lines.join("\n"),
    }),
  });
  if (!response.ok) {
    return Response.json({ delivered: false, reason: "email_send_failed" }, { status: 502 });
  }
  return Response.json({ delivered: true });
}
