"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="card"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <h3 className="text-lg font-bold text-[color:var(--brand-blue)]">
        Send a message
      </h3>
      <div className="mt-4 grid sm:grid-cols-2 gap-4">
        <label className="block text-sm">
          <span className="font-semibold">Full name</span>
          <input
            type="text"
            required
            placeholder="Your name"
            className="mt-1 w-full rounded-md border border-[color:var(--border)] px-3 py-2 outline-none focus:border-[color:var(--brand-blue)]"
          />
        </label>
        <label className="block text-sm">
          <span className="font-semibold">Email</span>
          <input
            type="email"
            required
            placeholder="you@example.com"
            className="mt-1 w-full rounded-md border border-[color:var(--border)] px-3 py-2 outline-none focus:border-[color:var(--brand-blue)]"
          />
        </label>
      </div>
      <label className="mt-4 block text-sm">
        <span className="font-semibold">Message</span>
        <textarea
          rows={4}
          required
          placeholder="Tell us how you'd like to get involved"
          className="mt-1 w-full rounded-md border border-[color:var(--border)] px-3 py-2 outline-none focus:border-[color:var(--brand-blue)]"
        />
      </label>
      <button type="submit" className="btn-primary mt-5 w-full">
        {submitted ? "Thank you! We will be in touch." : "Send Message"}
      </button>
    </form>
  );
}
