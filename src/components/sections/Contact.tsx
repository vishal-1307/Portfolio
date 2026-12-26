"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";

const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("company")) return;

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setStatus("error");
      return;
    }

    if (!endpoint) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name} (${email})`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message, ...(accessKey && { access_key: accessKey }) }),
      });
      if (!response.ok) throw new Error("Message request failed");

      if (accessKey) {
        const result = (await response.json()) as { success?: boolean };
        if (result.success !== true) throw new Error("The contact provider did not accept the message");
      }

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="wrap section" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div className="contact-intro">
          <h2 id="contact-title">Get in touch</h2>
          <p>I’m open to full-stack and applied AI internships, and freelance web development.</p>
          <a className="text-link contact-email" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} aria-label="Contact Vishal">
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="company">Leave this empty</label>
            <input id="company" name="company" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="contact-fields">
            <label htmlFor="contact-name">Name
              <input id="contact-name" name="name" autoComplete="name" maxLength={120} required />
            </label>
            <label htmlFor="contact-email">Email
              <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required />
            </label>
          </div>
          <label htmlFor="contact-message">Message
            <textarea id="contact-message" name="message" rows={4} maxLength={2000} required />
          </label>
          <button className="button button-primary" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : endpoint ? "Send message" : "Open email draft"}
          </button>
          {status === "sent" && <p className="form-feedback" role="status">Message sent. Thank you.</p>}
          {status === "error" && (
            <p className="form-feedback form-error" role="alert">
              Couldn’t send the message. Check the fields or <a href={`mailto:${site.email}`}>email me directly</a>.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
