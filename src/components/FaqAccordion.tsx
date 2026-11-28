"use client";

import { useState } from "react";

/**
 * Collapsible FAQ accordion — one answer open at a time, with the +/× toggle
 * and hairline dividers used across the site. First item open by default.
 */
export default function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-[var(--line-soft)]">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className="border-b border-[var(--line-soft)]">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="group w-full flex items-center justify-between gap-6 py-5 text-left"
            >
              <span className="display text-[1.15rem] lg:text-[1.25rem] text-ink">{it.q}</span>
              <span
                className="shrink-0 w-8 h-8 rounded-full border border-[var(--line)] flex items-center justify-center text-[1.1rem] text-ink-2 transition-all duration-300 group-hover:border-ink group-hover:text-ink"
                style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                aria-hidden
              >
                +
              </span>
            </button>
            <div
              className="overflow-hidden transition-all duration-400 ease-out"
              style={{ maxHeight: isOpen ? 360 : 0, opacity: isOpen ? 1 : 0 }}
            >
              <p className="text-[0.98rem] leading-relaxed text-ink-2 pb-6 pr-8 max-w-[62ch]">
                {it.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
