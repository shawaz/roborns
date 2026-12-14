import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * Lead storage is optional.
 * - LEADS_WEBHOOK_URL: HTTPS endpoint that accepts a JSON POST. This is the
 *   store that works on Vercel. No other secret is read.
 * - LEADS_FILE: a filesystem path, used only when the app is not running on
 *   Vercel. The old default (/home/centos/codelude/data/leads.json) is not
 *   used: that path does not persist on Vercel, and a failed write must not
 *   be reported as success.
 * If neither is set, this route returns 503 and the form asks the visitor
 * to email shawaz@roborns.com.
 */

type LeadBody = {
  name?: unknown;
  email?: unknown;
  organisation?: unknown;
  interest?: unknown;
  message?: unknown;
  source?: unknown;
};

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function webhookUrl() {
  const raw = process.env.LEADS_WEBHOOK_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  let body: LeadBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "The request was not valid JSON." }, { status: 400 });
  }

  const name = text(body.name, 200);
  const email = text(body.email, 320);
  const interest = text(body.interest, 120);
  const message = text(body.message, 5000);
  const organisation = text(body.organisation, 200);
  const source = text(body.source, 200) || "roborns.com";

  if (!name || !email || !email.includes("@") || !interest || !message) {
    return NextResponse.json(
      { error: "Name, email, topic, and message are required." },
      { status: 400 },
    );
  }

  const lead = {
    id: `ROB-${Date.now()}`,
    name,
    email,
    organisation,
    interest,
    message,
    source,
    venture: "Roborns",
    date: new Date().toISOString(),
  };

  const hook = webhookUrl();
  if (hook) {
    try {
      const response = await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (!response.ok) {
        return NextResponse.json(
          { error: "The enquiry store rejected the message." },
          { status: 502 },
        );
      }
      return NextResponse.json({ ok: true, stored: "webhook" });
    } catch {
      return NextResponse.json(
        { error: "The enquiry store could not be reached." },
        { status: 502 },
      );
    }
  }

  const file = process.env.LEADS_FILE?.trim();
  if (file && !process.env.VERCEL) {
    try {
      const dir = path.dirname(file);
      fs.mkdirSync(dir, { recursive: true });
      const existing = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : [];
      const leads = Array.isArray(existing) ? existing : [];
      leads.unshift(lead);
      fs.writeFileSync(file, JSON.stringify(leads, null, 2));
      return NextResponse.json({ ok: true, stored: "file" });
    } catch {
      return NextResponse.json(
        { error: "The enquiry could not be written to the configured file." },
        { status: 500 },
      );
    }
  }

  return NextResponse.json(
    {
      error:
        "Lead storage is not configured on this server. Email shawaz@roborns.com instead.",
    },
    { status: 503 },
  );
}
