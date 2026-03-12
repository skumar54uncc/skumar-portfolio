"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "./ThemeProvider";
import { ShaileshLogo } from "./ShaileshLogo";
import "./Header.css";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/unc-charlotte", label: "Life at UNC Charlotte" },
  { href: "/experiences", label: "Experiences" },
  { href: "/projects", label: "Projects" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact" },
];

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border-0 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      style={{
        backgroundColor: isDark ? "var(--card)" : "#d1d5db",
      }}
    >
      <span
        className="absolute flex h-7 w-7 items-center justify-center rounded-full shadow-sm transition-transform duration-200 ease-out"
        style={{
          left: 4,
          transform: isDark ? "translateX(22px)" : "translateX(0)",
          backgroundColor: isDark ? "#f5f5f5" : "#374151",
          color: isDark ? "#1f2937" : "#fff",
        }}
      >
        {isDark ? (
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        ) : (
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        )}
      </span>
    </button>
  );
}

const STUCK_SCROLL_THRESHOLD = 60;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isStuck, setIsStuck] = useState(false);
  const [bubbleStyle, setBubbleStyle] = useState<{ left: number; top: number; width: number; height: number } | null>(null);
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsStuck(window.scrollY > STUCK_SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Position sliding bubble behind active nav link (Raul Dronca style) */
  useEffect(() => {
    const pill = pillRef.current;
    if (!pill) return;
    const active = pill.querySelector(".nav-pill__link--active") as HTMLElement | null;
    if (!active) {
      setBubbleStyle(null);
      return;
    }
    const update = () => {
      const pillRect = pill.getBoundingClientRect();
      if (pillRect.width === 0) {
        setBubbleStyle(null);
        return;
      }
      const activeRect = active.getBoundingClientRect();
      setBubbleStyle({
        left: activeRect.left - pillRect.left,
        top: activeRect.top - pillRect.top,
        width: activeRect.width,
        height: activeRect.height,
      });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(pill);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <div className={`header-stuck-wrap ${isStuck ? "is-stuck" : ""}`}>
      <header className="site-header" role="banner">
        <nav className="site-nav" aria-label="Main">
          <Link
            href="/"
            className="site-nav__brand"
            aria-label="Shailesh Kumar – Home"
          >
            <ShaileshLogo />
            <span className="site-nav__brand-suffix"> Kumar</span>
          </Link>

          {/* Desktop / tablet: pill nav with sliding bubble + toggle */}
          <div className="site-nav__links">
            <div className="nav-pill" ref={pillRef}>
              {bubbleStyle && (
                <span
                  className="nav-pill__bubble"
                  aria-hidden
                  style={{
                    left: bubbleStyle.left,
                    top: bubbleStyle.top,
                    width: bubbleStyle.width,
                    height: bubbleStyle.height,
                  }}
                />
              )}
              {nav.map(({ href, label }) => {
                const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={`nav-pill__link ${isActive ? "nav-pill__link--active" : ""}`}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
            <ThemeToggle />
          </div>

          {/* Mobile: menu button (links in drawer) */}
          <div className="site-nav__mobile">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="site-nav__menu-btn"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={`site-nav__drawer ${mobileOpen ? "site-nav__drawer--open" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <nav className="site-nav__drawer-nav" aria-label="Main">
          {nav.map(({ href, label }) => {
            const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`site-nav__drawer-link ${isActive ? "site-nav__drawer-link--active" : ""}`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
