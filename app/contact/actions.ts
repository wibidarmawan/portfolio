"use server";

import { person } from "@/lib/resume";

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  // Echoed back so a failed send keeps what the visitor typed.
  values?: { name: string; email: string; topic: string; message: string };
};

const TOPICS = ["Full-time role", "Freelance project", "Something else"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// A public form: no login, so it validates everything, ignores bots that fill the
// hidden field, and sends plain text only. Delivery goes through Resend when
// RESEND_API_KEY is set (see .env.example).
export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? "").trim().slice(0, 120),
    email: String(formData.get("email") ?? "").trim().slice(0, 200),
    topic: String(formData.get("topic") ?? ""),
    message: String(formData.get("message") ?? "").trim().slice(0, 5000),
  };

  // Honeypot: people never see this field, bots fill it in. Pretend it worked.
  if (String(formData.get("website") ?? "") !== "") return { status: "sent" };

  const errors: ContactState["errors"] = {};
  if (!values.name) errors.name = "Enter your name.";
  if (!EMAIL.test(values.email)) errors.email = "Enter an email address I can reply to.";
  if (values.message.length < 10) errors.message = "Write a little more so I know what it's about.";
  if (Object.keys(errors).length) return { status: "error", errors, values };

  const topic = TOPICS.includes(values.topic) ? values.topic : "Something else";
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      status: "error",
      message: `The form isn't connected yet. Please email ${person.email} instead.`,
      values,
    };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL ?? person.email],
        reply_to: values.email,
        subject: `${topic}: message from ${values.name}`,
        text: `${values.message}\n\n${values.name} <${values.email}>\nTopic: ${topic}`,
      }),
    });
    if (!response.ok) throw new Error(`Resend responded ${response.status}`);
  } catch {
    return {
      status: "error",
      message: `Your message couldn't be sent. Please try again, or email ${person.email}.`,
      values,
    };
  }

  return { status: "sent" };
}
