"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import { useActionState } from "react";
import { cn } from "cn";
import { sendMessage, type ContactState } from "./actions";

const TOPICS = ["Full-time role", "Freelance project", "Something else"];

const field =
  "w-full rounded-lg border border-line bg-night px-3.5 py-2.5 text-[0.9375rem] text-snow placeholder:text-[#8a8a8a] m-field hover:border-[#3a3a3a] aria-[invalid=true]:border-danger";

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, { status: "idle" });

  if (state.status === "sent") {
    return (
      <div role="status" className="pop rounded-xl border border-line bg-panel p-8">
        <span className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-[#161616] text-snow">
          <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" className="draw size-5">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h2 className="mt-5 text-2xl font-semibold tracking-[-0.03em]">Message sent</h2>
        <p className="mt-2 text-fog">Thanks for writing. I&apos;ll reply to the email address you gave.</p>
      </div>
    );
  }

  const v = state.values;
  const err = state.errors ?? {};

  return (
    <form action={action} noValidate className="rounded-xl border border-line bg-panel p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" id="name" error={err.name}>
          <input id="name" name="name" autoComplete="name" required defaultValue={v?.name}
            aria-invalid={!!err.name} aria-describedby={err.name ? "name-error" : undefined} className={field} />
        </Field>
        <Field label="Email" id="email" error={err.email}>
          <input id="email" name="email" type="email" autoComplete="email" required defaultValue={v?.email}
            aria-invalid={!!err.email} aria-describedby={err.email ? "email-error" : undefined} className={field} />
        </Field>
      </div>

      <fieldset className="mt-5">
        <legend className="text-sm font-medium">What is it about?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {TOPICS.map((topic, i) => (
            <label key={topic} className="cursor-pointer">
              <input type="radio" name="topic" value={topic} defaultChecked={v ? v.topic === topic : i === 0} className="peer sr-only" />
              <span className="inline-flex h-9 items-center rounded-full border border-line px-3.5 text-sm text-fog transition-colors hover:text-snow peer-checked:border-snow peer-checked:bg-snow peer-checked:text-night peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-snow">
                {topic}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Message" id="message" error={err.message} className="mt-5">
        <textarea id="message" name="message" rows={6} required defaultValue={v?.message}
          placeholder="The role or project, the team, and the timeline."
          aria-invalid={!!err.message} aria-describedby={err.message ? "message-error" : undefined}
          className={cn(field, "resize-y")} />
      </Field>

      {/* Honeypot for bots; hidden from people and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="press inline-flex h-11 items-center gap-2 rounded-lg bg-snow px-5 text-[0.9375rem] font-medium text-night transition-colors hover:bg-white disabled:cursor-progress disabled:opacity-70"
        >
          {pending ? (
            <>
              <Loader2 aria-hidden className="size-4 motion-safe:animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send message
              <ArrowRight aria-hidden className="size-4" />
            </>
          )}
        </button>
        <p aria-live="polite" className={cn("text-sm", state.message ? "text-danger" : "sr-only")}>
          {state.message ?? (Object.keys(err).length ? "Check the highlighted fields." : "")}
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  className,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
