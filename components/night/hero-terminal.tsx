"use client";

import { ArrowUpRight, Check, Copy, Terminal } from "lucide-react";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { cn } from "cn";
import { PlatformIcon } from "@/components/night/platform-icon";
import { compatibility, person, releases, type Platform } from "@/lib/resume";

const COMMANDS = [
  "help",
  "about",
  "experience",
  "projects",
  "skills",
  "education",
  "contact",
  "whoami",
  "ls",
  "clear",
] as const;

type CommandName = (typeof COMMANDS)[number];

const shipped = releases.flatMap((r) =>
  r.shipped.map((s) => ({
    ...s,
    company: r.company,
    period: s.period ?? r.period,
  })),
);

const technicalSkills = compatibility.filter((c) => c.label !== "Education");
const educationRow = compatibility.find((c) => c.label === "Education");

type LogEntry =
  | { id: number; kind: "welcome" }
  | { id: number; kind: "command"; command: string };

const HELP_ROWS: { cmd: CommandName; desc: string }[] = [
  { cmd: "about", desc: "Role, focus & location" },
  { cmd: "experience", desc: "Career timeline since 2021" },
  { cmd: "projects", desc: "Shipped apps & tech stacks" },
  { cmd: "skills", desc: "iOS, Android, web & tooling" },
  { cmd: "education", desc: "Degree & university" },
  { cmd: "contact", desc: "Email, phone, GitHub & LinkedIn" },
  { cmd: "whoami", desc: "Quick summary card" },
  { cmd: "ls", desc: "List sections" },
  { cmd: "clear", desc: "Clear output (Ctrl+L)" },
];

function longestCommonPrefix(items: string[]): string {
  if (items.length === 0) return "";
  let prefix = items[0];
  for (let i = 1; i < items.length; i++) {
    while (!items[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (!prefix) return "";
    }
  }
  return prefix;
}

function normalizeCommand(rawInput: string): string {
  const normalized = rawInput.trim().toLowerCase();
  const parts = normalized.split(/\s+/);
  let cmd = parts[0];
  const arg = parts[1];

  if (cmd === "?" || cmd === "man") cmd = arg || "help";
  if (cmd === "cls" || cmd === "reset") cmd = "clear";
  if ((cmd === "cat" || cmd === "open" || cmd === "cd") && arg) {
    cmd = arg.replace(/\/$/, "");
  }
  return cmd;
}

function ContactOutput() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      /* clipboard permission denied or unavailable */
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-dim">Email:</span>
        <a href={`mailto:${person.email}`} className="text-brand hover:underline">
          {person.email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-1 rounded border border-line bg-panel px-1.5 py-0.5 text-[11px] text-fog transition-colors hover:border-line-strong hover:text-snow"
        >
          {copiedEmail ? (
            <>
              <Check aria-hidden className="size-3 text-android" />
              Copied
            </>
          ) : (
            <>
              <Copy aria-hidden className="size-3" />
              Copy
            </>
          )}
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-dim">Phone:</span>
        <a href={person.phoneHref} className="text-snow hover:underline">
          {person.phone}
        </a>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-dim">GitHub:</span>
        <a href={person.github.url} target="_blank" rel="noopener noreferrer" className="text-snow hover:underline">
          github.com/{person.github.handle}
        </a>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-dim">LinkedIn:</span>
        <a href={person.linkedin.url} target="_blank" rel="noopener noreferrer" className="text-snow hover:underline">
          linkedin.com/in/{person.linkedin.handle}
        </a>
      </div>
      <p className="text-xs text-fog">
        {person.location} ({person.timezone}) · {person.availability}
      </p>
      <p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1 text-xs text-brand hover:underline"
        >
          Open contact form
          <ArrowUpRight aria-hidden className="size-3.5" />
        </Link>
      </p>
    </div>
  );
}

function CommandOutput({
  rawInput,
  onRunShortcut,
}: {
  rawInput: string;
  onRunShortcut: (cmd: string) => void;
}) {
  const cmd = normalizeCommand(rawInput);

  switch (cmd) {
    case "help":
      return (
        <div className="space-y-2.5">
          <p className="text-fog">Available commands:</p>
          <div className="grid gap-y-1">
            {HELP_ROWS.map((row) => (
              <div
                key={row.cmd}
                className="grid grid-cols-[6.75rem_1fr] items-baseline gap-2"
              >
                <button
                  type="button"
                  onClick={() => onRunShortcut(row.cmd)}
                  className="w-fit text-left font-medium text-brand underline-offset-4 hover:underline"
                >
                  {row.cmd}
                </button>
                <span className="text-prose">{row.desc}</span>
              </div>
            ))}
          </div>
          <p className="pt-1 text-xs text-dim">
            Shortcuts: Tab autocomplete · ↑/↓ history · Ctrl+L clear
          </p>
        </div>
      );

    case "about":
      return (
        <div className="space-y-2">
          <p className="font-semibold text-snow">{person.name}</p>
          <p className="text-fog">
            {person.role} · {person.location} ({person.timezone})
          </p>
          <p className="text-prose">
            I build and ship software end to end — architecture, interfaces, testing and
            release — and I&apos;ve shipped native iOS (Swift), Android (Kotlin) and web (Vue 3 +
            TypeScript). Mobile, web or a stack I haven&apos;t used yet: I&apos;ll take it on.
          </p>
          <p className="flex items-center gap-2 text-fog">
            <span aria-hidden className="size-1.5 rounded-full bg-android" />
            {person.availability}
          </p>
        </div>
      );

    case "whoami":
      return (
        <div className="space-y-1">
          <p className="text-snow">
            {person.shortName} · <span className="text-brand">{person.role}</span>
          </p>
          <p className="text-fog">
            {person.location} ({person.timezone})
          </p>
          <p className="text-prose">
            Shipped: iOS (since 2021) · Android (since 2021) · Web (since 2024)
          </p>
        </div>
      );

    case "experience":
      return (
        <div className="space-y-3">
          {releases.map((r) => (
            <div key={r.id} className="space-y-0.5 border-l border-line pl-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="font-semibold text-snow">{r.company}</span>
                <span className="text-xs text-dim">{r.period}</span>
              </div>
              <p className="text-xs text-fog">{r.role}</p>
              <p className="text-xs text-prose">
                Shipped: {r.shipped.map((s) => `${s.name} (${s.platform})`).join(" · ")}
              </p>
            </div>
          ))}
        </div>
      );

    case "projects":
      return (
        <div className="space-y-2.5">
          {shipped.map((s, idx) => (
            <div key={s.name} className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-dim">{idx + 1}.</span>
                <span className="font-medium text-snow">{s.name}</span>
                <span className="inline-flex items-center gap-1.5 text-xs text-fog">
                  <PlatformIcon platform={s.platform} className="size-3" />
                  {s.platform}
                </span>
                <span className="text-xs text-dim">· {s.company}</span>
              </div>
              <p className="pl-5 text-xs text-dim">{s.stack}</p>
            </div>
          ))}
          <p className="pt-1">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-xs text-brand hover:underline"
            >
              Open full Projects index
              <ArrowUpRight aria-hidden className="size-3.5" />
            </Link>
          </p>
        </div>
      );

    case "skills":
      return (
        <div className="space-y-1.5">
          {technicalSkills.map((row) => {
            const isPlatform =
              row.label === "iOS" || row.label === "Android" || row.label === "Web";
            return (
              <div key={row.label} className="grid grid-cols-[5.5rem_1fr] items-baseline gap-2">
                <span className="inline-flex items-center gap-1.5 text-snow">
                  {isPlatform && (
                    <PlatformIcon platform={row.label as Platform} className="size-3" />
                  )}
                  {row.label}
                </span>
                <span className="text-prose">{row.value}</span>
              </div>
            );
          })}
        </div>
      );

    case "education":
      return (
        <div className="space-y-1">
          <p className="font-semibold text-snow">Sam Ratulangi University</p>
          <p className="text-prose">
            {educationRow?.value.replace("Sam Ratulangi University, ", "") ??
              "Bachelor of Computer Science, 2015 – 2020"}
          </p>
          <p className="text-xs text-dim">
            Based in {person.location} ({person.timezone})
          </p>
        </div>
      );

    case "contact":
      return <ContactOutput />;

    case "ls":
      return (
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {(["about", "experience", "projects", "skills", "education", "contact"] as const).map(
            (dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => onRunShortcut(dir)}
                className="text-brand hover:underline"
              >
                {dir}/
              </button>
            ),
          )}
        </div>
      );

    case "pwd":
      return <p className="text-prose">/Users/christianto/portfolio</p>;

    case "uname":
      return <p className="text-prose">Darwin christianto-mbp Software-Engineer arm64</p>;

    default:
      return (
        <p className="text-danger">
          {rawInput.trim()}: command not found. Type{" "}
          <button
            type="button"
            onClick={() => onRunShortcut("help")}
            className="text-snow underline underline-offset-4"
          >
            help
          </button>{" "}
          to see available commands.
        </p>
      );
  }
}

export function HeroTerminal() {
  const nextId = useRef(1);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [draft, setDraft] = useState("");
  const [tabMatches, setTabMatches] = useState<string[]>([]);
  const [tabCycleIdx, setTabCycleIdx] = useState(0);
  const [entries, setEntries] = useState<LogEntry[]>([{ id: 0, kind: "welcome" }]);

  // The aurora drifts only while it is on screen: off screen its blobs pause, so the page
  // spends nothing on a glow nobody can see.
  const auroraRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = auroraRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      el.toggleAttribute("data-paused", !entry.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scroll only the internal terminal log when entries change.
  useEffect(() => {
    const el = logRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [entries]);

  const clearTerminal = useCallback(() => {
    setEntries([{ id: nextId.current++, kind: "welcome" }]);
    setTabMatches([]);
    setTabCycleIdx(0);
  }, []);

  const resetTerminal = useCallback(() => {
    setEntries([{ id: nextId.current++, kind: "welcome" }]);
    setInput("");
    setExpanded(false);
    setTabMatches([]);
    setTabCycleIdx(0);
    setHistoryIdx(-1);
    setDraft("");
  }, []);

  const executeCommand = useCallback((raw: string) => {
    const trimmed = raw.trim();
    setTabMatches([]);
    setTabCycleIdx(0);
    setInput("");
    setHistoryIdx(-1);
    setDraft("");

    if (!trimmed) return;

    setHistory((prev) => (prev[0] === trimmed ? prev : [trimmed, ...prev]));

    if (normalizeCommand(trimmed) === "clear") {
      setEntries([{ id: nextId.current++, kind: "welcome" }]);
      return;
    }

    const id = nextId.current++;
    setEntries((prev) => [...prev, { id, kind: "command", command: trimmed }]);
  }, []);

  const ghostSuffix = useMemo(() => {
    const trimmed = input.trimStart().toLowerCase();
    if (!trimmed || trimmed.includes(" ")) return "";
    const matches = COMMANDS.filter((c) => c.startsWith(trimmed));
    if (matches.length === 0) return "";
    const first = matches[0];
    if (first === trimmed) return "";
    return first.slice(trimmed.length);
  }, [input]);

  const onInputChange = (val: string) => {
    setInput(val);
    setTabMatches([]);
    setTabCycleIdx(0);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      executeCommand(input);
      return;
    }

    if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      clearTerminal();
      return;
    }

    if (e.key === "ArrowUp") {
      if (history.length === 0) return;
      e.preventDefault();
      setTabMatches([]);
      if (historyIdx === -1) setDraft(input);
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next]);
      return;
    }

    if (e.key === "ArrowDown") {
      if (historyIdx === -1) return;
      e.preventDefault();
      setTabMatches([]);
      const next = historyIdx - 1;
      if (next < 0) {
        setHistoryIdx(-1);
        setInput(draft);
      } else {
        setHistoryIdx(next);
        setInput(history[next]);
      }
      return;
    }

    if (e.key === "ArrowRight" && ghostSuffix) {
      const el = e.currentTarget;
      if (el.selectionStart === input.length && el.selectionEnd === input.length) {
        e.preventDefault();
        setInput(input + ghostSuffix);
        setTabMatches([]);
      }
      return;
    }

    if (e.key === "Tab") {
      const trimmed = input.trim().toLowerCase();
      if (!trimmed || trimmed.includes(" ")) return;

      // Continue cycling active multi-match candidates before re-filtering.
      if (tabMatches.length > 1 && tabMatches.includes(trimmed)) {
        e.preventDefault();
        const idx = (tabCycleIdx + 1) % tabMatches.length;
        setTabCycleIdx(idx);
        setInput(tabMatches[idx]);
        return;
      }

      const matches = COMMANDS.filter((c) => c.startsWith(trimmed));
      if (matches.length === 0) return;

      e.preventDefault();

      if (matches.length === 1) {
        setInput(matches[0]);
        setTabMatches([]);
        setTabCycleIdx(0);
        return;
      }

      const lcp = longestCommonPrefix(matches);
      if (lcp.length > trimmed.length) {
        setInput(lcp);
        setTabMatches(matches);
        setTabCycleIdx(0);
      } else {
        setTabMatches(matches);
        setTabCycleIdx(0);
        setInput(matches[0]);
      }
    }
  };

  const focusInputIfNotSelecting = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    const selection = window.getSelection()?.toString();
    if (!selection) inputRef.current?.focus();
  };

  return (
    <div className="group relative">
      {/* A sunset aura behind the terminal only: amber, orange, violet, indigo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] [background:linear-gradient(to_top_right,var(--sunset-amber),var(--sunset-orange)_32%,var(--sunset-violet)_68%,var(--sunset-indigo))] opacity-[var(--term-halo-opacity)] blur-3xl transition-opacity duration-300 group-hover:opacity-35 md:-inset-10"
      />
      {/* Over it, three soft blobs of the same colours drift slowly round the frame, so the
          glow moves like light through a window (.term-aurora in globals.css). */}
      <div ref={auroraRef} aria-hidden className="term-aurora">
        <span className="term-aurora__blob term-aurora__blob--amber" />
        <span className="term-aurora__blob term-aurora__blob--orange" />
        <span className="term-aurora__blob term-aurora__blob--violet" />
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-[var(--term-bg)] shadow-[var(--term-shadow)] backdrop-blur-xl transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-snow">
        {/* Window chrome */}
        <div
          role="toolbar"
          aria-label="Terminal toolbar"
          className="flex items-center justify-between border-b border-line bg-[var(--term-chrome)] px-4 py-2.5"
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Clear terminal"
                title="Clear (Ctrl+L)"
                onClick={clearTerminal}
                className="size-3 rounded-full bg-[#ff5f56] transition-transform hover:scale-110"
              />
              <button
                type="button"
                aria-label="Reset terminal"
                title="Reset session"
                onClick={resetTerminal}
                className="size-3 rounded-full bg-[#ffbd2e] transition-transform hover:scale-110"
              />
              <button
                type="button"
                aria-label={expanded ? "Restore terminal height" : "Expand terminal height"}
                aria-pressed={expanded}
                title={expanded ? "Restore height" : "Expand height"}
                onClick={() => setExpanded((v) => !v)}
                className="size-3 rounded-full bg-[#27c93f] transition-transform hover:scale-110"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-fog">
              <Terminal aria-hidden className="size-3.5" />
              terminal
            </span>
          </div>
          <span className="hidden font-mono text-[11px] text-dim sm:inline">
            Tab ↹ · ↑/↓ · ^L
          </span>
        </div>

        {/* Scrollable terminal log + live prompt */}
        <div
          ref={logRef}
          role="log"
          aria-live="polite"
          aria-label="Interactive portfolio terminal output"
          onClick={focusInputIfNotSelecting}
          className={cn(
            "cursor-text overflow-y-auto bg-gradient-to-b from-[var(--term-log-top)] to-[var(--term-log-bottom)] p-4 font-mono text-[0.8125rem] leading-[1.6] shadow-[inset_0_0_28px_var(--term-inset)] transition-[height] duration-200 sm:text-[0.875rem]",
            expanded
              ? "h-[360px] sm:h-[420px] md:h-[490px]"
              : "h-[280px] sm:h-[330px] md:h-[400px]",
          )}
        >
          <div className="space-y-4">
            {entries.map((entry) =>
              entry.kind === "welcome" ? (
                <p key={entry.id} className="text-fog">
                  Welcome! Type <span className="text-snow">&apos;help&apos;</span> to explore.
                </p>
              ) : (
                <div key={entry.id} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className="select-none font-semibold text-[var(--term-prompt)]"
                    >
                      &gt;
                    </span>
                    <span className="text-snow">{entry.command}</span>
                  </div>
                  <CommandOutput rawInput={entry.command} onRunShortcut={executeCommand} />
                </div>
              ),
            )}

            {/* Active prompt row. 16px on touch screens: iOS Safari zooms the page into any
                input whose text is smaller when it gets focus. */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 pointer-coarse:text-base">
                <span aria-hidden className="select-none font-semibold text-[var(--term-prompt)]">
                  &gt;
                </span>
                <div className="relative min-w-0 flex-1">
                  {ghostSuffix && (
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 flex items-center whitespace-pre font-mono"
                    >
                      <span className="invisible">{input}</span>
                      <span className="text-dim">{ghostSuffix}</span>
                    </div>
                  )}
                  <input
                    ref={inputRef}
                    id="terminal-command"
                    name="terminal-command"
                    type="text"
                    value={input}
                    onChange={(e) => onInputChange(e.target.value)}
                    onKeyDown={onKeyDown}
                    spellCheck={false}
                    autoCapitalize="none"
                    autoComplete="off"
                    autoCorrect="off"
                    aria-label="Enter a terminal command"
                    placeholder="Type 'help'..."
                    className="w-full bg-transparent font-mono text-snow outline-none placeholder:text-dim focus-visible:outline-none"
                  />
                </div>
              </div>

              {tabMatches.length > 1 && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pl-4 text-xs text-dim">
                  <span>Matches:</span>
                  {tabMatches.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => executeCommand(m)}
                      className={cn(
                        "hover:text-snow",
                        m === input ? "font-medium text-brand" : "text-fog",
                      )}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
