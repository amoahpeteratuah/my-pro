"use client";

import { useState } from "react";

const initialValues = { name: "", email: "", message: "" };

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = "Please enter a valid email.";
    if (values.message.trim().length < 10) nextErrors.message = "Please add at least 10 characters.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    setStatus("");
    if (!validate()) return;
    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to send your message.");
      setStatus("Message sent. Thank you for reaching out.");
      setValues(initialValues);
    } catch (error) {
      setStatus(error.message || "Unable to send your message.");
    } finally {
      setSubmitting(false);
    }
  };

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  return (
    <section id="contact" aria-label="Contact" className="px-6 py-32 md:px-10 md:py-44">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-10">
        <div className="col-span-12 md:col-span-5">
          <p className="mb-5 text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">Contact</p>
          <h2 className="text-5xl font-bold leading-[0.9] tracking-[-0.06em] md:text-7xl">
            <span className="block font-[var(--font-display)] italic font-normal text-[var(--text)]" style={{ WebkitTextStroke: "1px var(--text)", WebkitTextFillColor: "transparent" }}>Let&apos;s</span>
            connect
          </h2>
          <div className="mt-10 flex flex-wrap gap-5 text-sm text-[var(--muted)]">
            <a href="https://github.com/amoahpeteratuah" target="_blank" rel="noreferrer" className="hover:text-[var(--text)]">GitHub</a>
            <a href="https://www.linkedin.com/in/peteramoahatuah" target="_blank" rel="noreferrer" className="hover:text-[var(--text)]">LinkedIn</a>
            <a href="https://x.com/Mr_True7" target="_blank" rel="noreferrer" className="hover:text-[var(--text)]">X</a>
          </div>
        </div>
        <form onSubmit={submit} noValidate className="col-span-12 md:col-span-6 md:col-start-7">
          {[
            ["name", "Name", "text"],
            ["email", "Email", "email"],
          ].map(([name, label, type]) => (
            <div key={name} className="mb-7">
              <label htmlFor={name} className="mb-2 block text-xs uppercase tracking-[0.18em] text-[var(--muted)]">{label}</label>
              <input id={name} name={name} type={type} value={values[name]} onChange={update} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-error` : undefined} className="w-full border-0 border-b border-[var(--line)] bg-transparent py-3 text-base text-[var(--text)] outline-none transition-colors focus:border-[var(--accent)]" />
              {errors[name] && <p id={`${name}-error`} className="mt-2 text-xs text-[var(--accent-warm)]">{errors[name]}</p>}
            </div>
          ))}
          <div>
            <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Message</label>
            <textarea id="message" name="message" rows={4} value={values.message} onChange={update} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} className="w-full resize-y border-0 border-b border-[var(--line)] bg-transparent py-3 text-base text-[var(--text)] outline-none transition-colors focus:border-[var(--accent)]" />
            {errors.message && <p id="message-error" className="mt-2 text-xs text-[var(--accent-warm)]">{errors.message}</p>}
          </div>
          <button type="submit" disabled={submitting} className="mt-8 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-60">
            {submitting ? "Sending..." : "Send message"}
          </button>
          {status && <p role="status" className="mt-5 text-sm text-[var(--muted)]">{status}</p>}
        </form>
      </div>
    </section>
  );
}
