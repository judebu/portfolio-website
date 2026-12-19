"use client";

import { useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { profiles } from "@/content/site";
import { TextMorph } from "./motion-primitives/text-morph";
import { primaryButton } from "./ui";

// These identifiers are the public configuration for the existing EmailJS template.
const emailConfig = {
  service_id: "default_service",
  template_id: "template_83hkjjd",
  user_id: "JmYphf3DEmh3xw3FT",
};

const field = "grid gap-1.5 text-[13px] font-medium";
const input = "w-full min-w-0 min-h-12 rounded-control border border-line bg-surface px-3 py-[11px] text-[16px] font-normal placeholder:text-muted transition-colors duration-150 focus:border-accent focus:outline-hidden";

export function ContactForm() {
  const sending = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    sending.current = true;
    setStatus("sending");

    const form = event.currentTarget;
    const body = new FormData(form);
    for (const [key, value] of Object.entries(emailConfig)) body.set(key, value);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send-form", { method: "POST", body, signal: controller.signal });
      if (!response.ok) throw new Error(`EmailJS returned ${response.status}`);
      form.reset();
      setStatus("success");
      toast.success("Message sent", { description: "I will get back to you soon." });
    } catch {
      setStatus("error");
      toast.error("Message could not be sent", { description: `Reach me on LinkedIn or email ${profiles.email}.` });
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
    }
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="grid gap-x-4 gap-y-5 border-t border-line pt-6 compact:grid-cols-2 wide:border-s wide:border-t-0 wide:ps-[clamp(20px,4vw,48px)] wide:pt-0">
      <label className={field} htmlFor="name">
        Name
        <input type="text" name="from_name" id="name" autoComplete="name" placeholder="Name" required className={input} />
      </label>
      <label className={field} htmlFor="email">
        Email
        <input type="email" name="reply_to" id="email" autoComplete="email" placeholder="Email" required className={input} />
      </label>
      <label className={`${field} col-span-full`} htmlFor="message">
        Message
        <textarea name="message" id="message" placeholder="Message" required className={`${input} min-h-[152px] resize-y`} />
      </label>
      <input type="hidden" name="to_email" value={profiles.email} />
      <div className="col-span-full">
        <button type="submit" disabled={status === "sending"} className={primaryButton}>
          <TextMorph>{status === "sending" ? "Sending..." : "Send Email"}</TextMorph>
        </button>
        <p role="status" className={`not-empty:mt-2.5 text-[14px] ${status === "success" ? "text-success" : "text-error"}`}>
          {status === "success" && "Message sent. I will get back to you soon."}
          {status === "error" && <>Message could not be sent. You can reach me on <a href={profiles.linkedIn} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">LinkedIn</a>.</>}
        </p>
      </div>
    </form>
  );
}
