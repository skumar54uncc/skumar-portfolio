"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import "./FloatingMenu.css";

const MENU_LINKS = [
  { label: "GitHub", href: "https://github.com/skumar54uncc", icon: "github", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shailesh-entrant", icon: "in", external: true },
  { label: "Instagram", href: "https://www.instagram.com/shailesh.entrant/", icon: "ig", external: true },
];

export function FloatingMenu() {
  const [open, setOpen] = useState(false);

  const toggle = useCallback(() => {
    setOpen((prev) => !prev);
  }, []);

  return (
    <div className="floating-menu">
      {/* Menu panel: vertical list, black bg, glowing items */}
      <div
        className={`floating-menu__panel ${open ? "floating-menu__panel--open" : ""}`}
        aria-hidden={!open}
        aria-label="Social and contact menu"
      >
        <nav className="floating-menu__nav">
          {MENU_LINKS.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="floating-menu__item"
                aria-label={item.label}
              >
                {item.icon === "github" ? <GitHubIcon /> : item.icon === "ig" ? <InstagramIcon /> : item.icon}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="floating-menu__item"
                onClick={() => setOpen(false)}
                aria-label={item.label}
              >
                {item.icon}
              </Link>
            )
          )}
        </nav>
      </div>

      {/* Jumpy triangle button — bottom left */}
      <button
        type="button"
        onClick={toggle}
        className={`floating-menu__trigger ${open ? "floating-menu__trigger--open" : ""}`}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        <svg viewBox="0 0 638.54 568" className="floating-menu__triangle" aria-hidden>
          <defs>
            <linearGradient id="floating-g3" x1="76.85%" y1="110.31%" x2="23.15%" y2="-10.31%">
              <stop stopColor="#00f" stopOpacity={0.99} />
              <stop offset="0.707" stopColor="#00f" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="floating-g2" x1="-5.92%" y1="7.86%" x2="105.92%" y2="92.14%">
              <stop stopColor="#0f0" stopOpacity={0.99} />
              <stop offset="0.707" stopColor="#0f0" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="floating-g1" x1="92.14%" y1="-5.92%" x2="7.86%" y2="105.92%">
              <stop stopColor="#f00" stopOpacity={0.99} />
              <stop offset="0.707" stopColor="#f00" stopOpacity={0} />
            </linearGradient>
          </defs>
          <g className="triangle-outer">
            <g className="triangle-inner">
              <path fill="url(#floating-g3)" d="M270.28,28.29L7.66,483.14c-21.78,37.72,5.44,84.86,48.99,84.86h525.22c43.55,0,70.77-47.14,48.99-84.86L368.26,28.29c-21.78-37.72-76.21-37.72-97.99,0Z" />
              <path fill="url(#floating-g2)" d="M270.28,28.29L7.66,483.14c-21.78,37.72,5.44,84.86,48.99,84.86h525.22c43.55,0,70.77-47.14,48.99-84.86L368.26,28.29c-21.78-37.72-76.21-37.72-97.99,0Z" />
              <path fill="url(#floating-g1)" d="M270.28,28.29L7.66,483.14c-21.78,37.72,5.44,84.86,48.99,84.86h525.22c43.55,0,70.77-47.14,48.99-84.86L368.26,28.29c-21.78-37.72-76.21-37.72-97.99,0Z" />
            </g>
          </g>
        </svg>
      </button>
    </div>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="floating-menu__ig" fill="currentColor" aria-hidden>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="floating-menu__ig" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="1.5" />
    </svg>
  );
}
