"use client";

import { useState } from "react";
import { ENQUIRY_EMAIL } from "@/lib/company";

interface Props {
  interest: string;
  config?: string;
  source?: string;
  label?: string;
  interests?: string[];
}

export function LeadForm({ interest, config = "", source = "", label, interests }: Props) {
  const [selectedInterest, setSelectedInterest] = useState(interest);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [opened, setOpened] = useState(false);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Interest: ${selectedInterest}`,
      config ? `Note: ${config}` : "",
      source ? `Page: ${source}` : "",
      "",
      message,
    ].filter(Boolean).join("\n");
    window.location.href = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(selectedInterest)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  if (opened) {
    return (
      <div className="ok" role="status">
        <h3>Email draft opened</h3>
        <p className="note">
          If your mail app did not open, write to{" "}
          <a href={`mailto:${ENQUIRY_EMAIL}`}>{ENQUIRY_EMAIL}</a>.
          Nothing is stored on this site.
        </p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      <p className="kicker">{label || selectedInterest}</p>
      {interests && interests.length > 0 ? (
        <label className="field">
          <span>Interest</span>
          <select value={selectedInterest} onChange={(event) => setSelectedInterest(event.target.value)} required>
            {interests.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      ) : null}
      {config ? <p className="note">{config}</p> : null}
      <label className="field">
        <span>Your name</span>
        <input type="text" value={name} onChange={(event) => setName(event.target.value)} required autoComplete="name" />
      </label>
      <label className="field">
        <span>Email address</span>
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" />
      </label>
      <label className="field">
        <span>Message</span>
        <textarea rows={4} value={message} onChange={(event) => setMessage(event.target.value)} />
      </label>
      <button type="submit" className="btn">Email {ENQUIRY_EMAIL}</button>
    </form>
  );
}
