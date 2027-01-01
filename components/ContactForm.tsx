"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";

export function ContactForm({ contactEmail }: { contactEmail: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Formula feedback / correction");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete your name, email address, and message.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
    `[${topic}] from ${name || "Visitor"}`
  )}&body=${encodeURIComponent(message)}`;

  if (submitted) {
    return (
      <div className="retro-panel space-y-4 bg-[#FEF9E7] p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#252525]" />
        <h3 className="text-xl font-extrabold text-[#252525]">
          Message Ready to Send
        </h3>
        <p className="mx-auto max-w-md text-sm text-[#3A3A3A]">
          This site runs without a backend mail server by default. Click below to open your email client with your message pre-filled, or send directly to{" "}
          <strong>{contactEmail}</strong>.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={mailtoHref} className="retro-btn retro-btn-pink px-5 py-2.5 text-sm">
            <Mail className="h-4 w-4" />
            Open Email App
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setMessage("");
            }}
            className="retro-btn retro-btn-white px-5 py-2.5 text-sm"
          >
            Write Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="retro-panel space-y-4 p-6" noValidate>
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-bold text-[#252525]">
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Jane Doe"
          className="retro-input"
          required
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-bold text-[#252525]">
          Email Address
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="jane@example.com"
          className="retro-input"
          required
        />
      </div>

      <div>
        <label htmlFor="contact-topic" className="mb-1.5 block text-sm font-bold text-[#252525]">
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="retro-input"
        >
          <option>Formula feedback / correction</option>
          <option>Request a new calculator</option>
          <option>Bug or accessibility report</option>
          <option>General inquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-bold text-[#252525]">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us which calculator or formula you are writing about..."
          className="retro-input"
          required
        />
      </div>

      {error && (
        <p role="alert" className="rounded-lg border border-[#EFE5CE] bg-[#FEF9E7] px-3 py-2 text-sm font-bold text-[#252525]">
          {error}
        </p>
      )}

      <button type="submit" className="retro-btn retro-btn-yellow w-full px-5 py-3 text-sm sm:w-auto">
        <Send className="h-4 w-4" />
        Prepare Message
      </button>
    </form>
  );
}
