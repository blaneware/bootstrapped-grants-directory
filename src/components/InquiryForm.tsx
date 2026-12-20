"use client";

import { FormEvent, useState } from "react";

type Kind = "submit" | "sponsor";

export function InquiryForm({ kind }: { kind: Kind }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind,
          name: data.get("name"),
          email: data.get("email"),
          organization: data.get("organization"),
          programName: data.get("programName"),
          officialUrl: data.get("officialUrl"),
          message: data.get("message"),
          companyWebsite: data.get("companyWebsite"),
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setStatus("error");
        setMessage(payload.error || "The form could not be sent.");
        return;
      }
      form.reset();
      setStatus("sent");
      setMessage("Received. We review submissions before anything is added to the directory.");
    } catch {
      setStatus("error");
      setMessage("The form could not be sent. Try again in a moment.");
    }
  }

  return (
    <form className="inquiry-form" onSubmit={onSubmit}>
      <label>
        Your name
        <input name="name" required maxLength={120} autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required maxLength={160} autoComplete="email" />
      </label>
      <label>
        Organization
        <input name="organization" maxLength={160} autoComplete="organization" />
      </label>
      {kind === "submit" ? (
        <>
          <label>
            Program name
            <input name="programName" required maxLength={160} />
          </label>
          <label>
            Official program URL
            <input name="officialUrl" type="url" required maxLength={300} placeholder="https://" />
          </label>
        </>
      ) : (
        <label>
          Company or program to feature
          <input name="programName" maxLength={160} />
        </label>
      )}
      <label>
        {kind === "submit" ? "Deadline, eligibility, and anything we should verify" : "What you want featured, and the official URL if you have one"}
        <textarea name="message" required maxLength={2000} rows={6} />
      </label>
      <label className="hp" aria-hidden="true">
        Company website
        <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
      </label>
      <button type="submit" disabled={status === "sending"} aria-busy={status === "sending"}>
        {status === "sending" ? "Sending" : kind === "submit" ? "Submit program" : "Request a featured slot"}
      </button>
      {message ? <p className={status === "error" ? "form-error" : "form-ok"}>{message}</p> : null}
    </form>
  );
}
