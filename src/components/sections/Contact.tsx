"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";

export function Contact() {
  const [copyStatus, setCopyStatus] = useState("");
  const [draftStatus, setDraftStatus] = useState("");
  const [hasValidationError, setHasValidationError] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopyStatus("Email address copied.");
    } catch {
      setCopyStatus("Select the email address to copy it.");
    }
  }

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setHasValidationError(true);
      setDraftStatus("Enter your name, email address and a message.");
      event.currentTarget.querySelector<HTMLInputElement | HTMLTextAreaElement>(!name ? "#contact-name" : !email ? "#contact-email" : "#contact-message")?.focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name.replace(/[\r\n]+/g, " ")}`);
    const body = encodeURIComponent(`${message}\n\n${name} (${email})`);
    setHasValidationError(false);
    setDraftStatus("If your email app didn’t open, copy my address and paste it into a new message.");
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="wrap section" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div className="contact-intro">
          <h2 id="contact-title">Get in touch</h2>
          <p>{site.availability}</p>
          <a className="text-link contact-email" href={`mailto:${site.email}`}>{site.email}</a>
          <div className="contact-links">
            <button className="quiet-link" type="button" onClick={copyEmail}>Copy email</button>
            <a className="quiet-link" href={site.linkedin}>LinkedIn</a>
          </div>
          <p className="form-feedback" role="status">{copyStatus}</p>
        </div>
        <form className="contact-form" method="post" onSubmit={openDraft} aria-label="Email draft" aria-describedby="contact-help">
          <p className="form-feedback" id="contact-help">This opens your email app with a draft you can review and send.</p>
          <div className="contact-fields">
            <label htmlFor="contact-name">Name
              <input id="contact-name" name="name" autoComplete="name" maxLength={120} required />
            </label>
            <label htmlFor="contact-email">Email
              <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required />
            </label>
          </div>
          <label htmlFor="contact-message">Message
            <textarea id="contact-message" name="message" rows={4} maxLength={1200} required />
          </label>
          <button className="button button-primary" type="submit">Open email draft</button>
          <p className={`form-feedback${hasValidationError ? " form-error" : ""}`} role="status">{draftStatus}</p>
        </form>
        <noscript><p>Use the email address to open your email app.</p></noscript>
      </div>
    </section>
  );
}
