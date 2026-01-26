"use client";

import React, { useEffect } from "react";

export default function StrengthsModal({ open, strength, onClose }) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!open || !strength) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={`${strength.label} - CliftonStrengths`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <div className="absolute inset-0 bg-charcoal-900/70 backdrop-blur-sm" />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-charcoal-400/20 bg-charcoal-700/40 text-foreground shadow-[0_30px_90px_rgba(0,0,0,0.5)]">
        <div className="flex items-start justify-between gap-4 border-b border-charcoal-400/10 px-6 py-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
              CliftonStrengths&trade;
            </p>
            <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
              {strength.label}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground/80 transition hover:bg-charcoal-600/40 hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-iceblue-500"
            aria-label="Close modal"
          >
            <span aria-hidden="true" className="text-2xl leading-none">
              x
            </span>
          </button>
        </div>

        <div className="space-y-4 px-6 py-6 text-sm text-foreground/90">
          <p>{strength.summary}</p>

          <div className="rounded-2xl bg-charcoal-800/40 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
              How it shows up at work
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {strength.signals.map((signal) => (
                <li key={signal}>{signal}</li>
              ))}
            </ul>
          </div>

          {strength.note ? (
            <p className="text-xs text-muted-foreground">{strength.note}</p>
          ) : null}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-charcoal-400/10 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-charcoal-400/20 bg-charcoal-800/30 px-5 py-2 text-sm font-semibold text-foreground transition hover:bg-charcoal-800/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-iceblue-500"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
