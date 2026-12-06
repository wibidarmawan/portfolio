"use client";

import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "cn";

export type ThemePreference = "dark" | "light" | "system";

const STORAGE_KEY = "portfolio-theme";
const THEME_EVENT = "portfolio-theme-change";

const OPTIONS: { id: ThemePreference; label: string; Icon: typeof Moon }[] = [
  { id: "dark", label: "Dark", Icon: Moon },
  { id: "light", label: "Light", Icon: Sun },
  { id: "system", label: "System", Icon: Monitor },
];

function resolveTheme(pref: ThemePreference): "dark" | "light" {
  if (pref === "system") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return pref;
}

function readStoredPreference(): ThemePreference {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === "dark" || raw === "light" || raw === "system") return raw;
  } catch {
    /* localStorage unavailable */
  }
  return "light";
}

function applyTheme(pref: ThemePreference) {
  const resolved = resolveTheme(pref);
  const root = document.documentElement;
  root.setAttribute("data-theme", resolved);
  root.setAttribute("data-theme-pref", pref);
}

function subscribeTheme(onStoreChange: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) onStoreChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(THEME_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(THEME_EVENT, onStoreChange);
  };
}

export function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const pref = useSyncExternalStore<ThemePreference>(
    subscribeTheme,
    readStoredPreference,
    () => "light",
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Sync DOM attribute before paint (re-applies after Strict Mode dev remounts).
  useLayoutEffect(() => {
    applyTheme(pref);
  }, [pref]);

  // Follow OS color scheme changes when preference is "system".
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (readStoredPreference() === "system") applyTheme("system");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Close menu on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const selectTheme = (next: ThemePreference) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore storage failure */
    }
    applyTheme(next);
    window.dispatchEvent(new Event(THEME_EVENT));
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Theme"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="press inline-flex size-9 items-center justify-center rounded-lg border border-line bg-panel text-fog transition-colors hover:border-line-strong hover:bg-raised hover:text-snow"
      >
        {/* CSS-driven icon swap avoids hydration mismatch and pre-paint flicker. */}
        <Moon aria-hidden className="hidden size-4 [html[data-theme='dark']_&]:block" />
        <Sun aria-hidden className="hidden size-4 [html[data-theme='light']_&]:block" />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Color theme"
          className="m-swap absolute right-0 top-full z-50 mt-2 w-36 overflow-hidden rounded-xl border border-line bg-panel p-1 shadow-[0_14px_32px_-8px_rgba(0,0,0,0.28)]"
        >
          {OPTIONS.map(({ id, label, Icon }) => {
            const active = pref === id;
            return (
              <button
                key={id}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => selectTheme(id)}
                className={cn(
                  "flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
                  active
                    ? "bg-raised font-medium text-snow"
                    : "text-fog hover:bg-raised/70 hover:text-snow",
                )}
              >
                <span className="flex items-center gap-2">
                  <Icon aria-hidden className="size-3.5" />
                  {label}
                </span>
                {active && <Check aria-hidden className="size-3.5 text-brand" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
