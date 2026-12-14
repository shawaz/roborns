"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { EMAIL } from "@/lib/site";

const TOPICS = [
  { id: "general", label: "General" },
  { id: "compute", label: "Compute" },
  { id: "water", label: "Water" },
  { id: "minerals", label: "Minerals" },
  { id: "partnership", label: "Partnership" },
  { id: "careers", label: "Careers" },
  { id: "press", label: "Press" },
  { id: "deck", label: "Deck request under NDA" },
] as const;

type TopicId = (typeof TOPICS)[number]["id"];

function isTopic(value: string | null): value is TopicId {
  return TOPICS.some((topic) => topic.id === value);
}

function mailtoLink(fields: {
  name: string;
  email: string;
  organisation: string;
  topic: string;
  message: string;
}) {
  const subject = `Roborns enquiry — ${fields.topic}`;
  const body = [
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Organisation: ${fields.organisation || "—"}`,
    `Topic: ${fields.topic}`,
    "",
    fields.message,
  ].join("\n");
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const params = useSearchParams();
  const initial = params.get("topic");
  const [topic, setTopic] = useState<TopicId>(isTopic(initial) ? initial : "general");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const topicLabel = TOPICS.find((item) => item.id === topic)?.label ?? "General";
  const fallback = useMemo(
    () => mailtoLink({ name, email, organisation, topic: topicLabel, message }),
    [name, email, organisation, topicLabel, message],
  );

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          organisation,
          interest: topicLabel,
          message,
          source: "roborns.com/contact",
        }),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (response.ok && data?.ok) {
        setStatus("success");
        return;
      }
      setStatus("error");
      setError(
        data?.error ||
          "The message was not saved. Email shawaz@roborns.com and it will reach us directly.",
      );
    } catch {
      setStatus("error");
      setError("The message was not saved. Email shawaz@roborns.com and it will reach us directly.");
    }
  }

  if (status === "success") {
    return (
      <div className="form-success" role="status">
        <h2 style={{ fontSize: "2rem", marginBottom: "0.6rem" }}>Message saved</h2>
        <p className="prose">
          Your note was stored. We will reply to <strong>{email}</strong> if we can take it forward.
          This is an enquiry, not a confirmation of capacity, supply, or investment.
        </p>
      </div>
    );
  }

  return (
    <form className="enquiry" onSubmit={onSubmit} noValidate={false}>
      <label className="field">
        <span>Name</span>
        <input
          name="name"
          autoComplete="name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </label>
      <label className="field">
        <span>Email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>
      <label className="field">
        <span>Organisation <span style={{ fontWeight: 400, color: "var(--muted)" }}>(optional)</span></span>
        <input
          name="organization"
          autoComplete="organization"
          value={organisation}
          onChange={(event) => setOrganisation(event.target.value)}
        />
      </label>
      <label className="field">
        <span>Topic</span>
        <select name="topic" value={topic} onChange={(event) => setTopic(event.target.value as TopicId)}>
          {TOPICS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Message</span>
        <textarea
          name="message"
          required
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </label>
      <button className="btn" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <div className="form-error" role="alert">
          <p>{error}</p>
          <p style={{ marginTop: "0.6rem" }}>
            <a href={fallback}>Email this message to {EMAIL}</a>
          </p>
        </div>
      )}
      <p className="mail-fallback">
        Or write directly: <a href={fallback}>{EMAIL}</a>. A message here is an enquiry only.
      </p>
    </form>
  );
}
