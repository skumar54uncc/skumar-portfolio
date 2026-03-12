"use client";

import { useRef, useState } from "react";
import { useLogoShine } from "@/lib/useLogoShine";
import "./LogoShine.css";

const wrapperClass =
  "logo-shine flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[var(--bg-alt)] shadow-inner";

function alternateExtension(path: string): string | null {
  if (path.endsWith(".png")) return path.slice(0, -4) + ".jpg";
  if (path.endsWith(".jpg") || path.endsWith(".jpeg")) return path.replace(/\.jpe?g$/i, "") + ".png";
  return null;
}

export function ExperienceLogo({
  src,
  alt,
  size = "md",
}: {
  src: string;
  alt: string;
  size?: "sm" | "md";
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  useLogoShine(wrapperRef);

  const [error, setError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(src);
  const [triedAlternate, setTriedAlternate] = useState(false);

  const sizeClass = size === "sm" ? "h-12 w-12 min-h-[48px] min-w-[48px]" : "h-16 w-16 min-h-[64px] min-w-[64px]";

  const handleError = () => {
    if (triedAlternate) {
      setError(true);
      return;
    }
    const altSrc = alternateExtension(currentSrc);
    if (altSrc) {
      setTriedAlternate(true);
      setCurrentSrc(altSrc);
    } else {
      setError(true);
    }
  };

  if (error) {
    return (
      <div ref={wrapperRef} className={`${wrapperClass} ${sizeClass}`}>
        <span className="text-heading text-lg font-bold opacity-40" aria-hidden>
          {alt.charAt(0)}
        </span>
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className={`${wrapperClass} ${sizeClass} p-0.5`}>
      <img
        src={currentSrc}
        alt={`${alt} logo`}
        className="h-full w-full object-contain object-center"
        onError={handleError}
        loading="lazy"
      />
    </div>
  );
}
