"use client";

import { useRef, useState } from "react";
import { useLogoShine } from "@/lib/useLogoShine";
import "./LogoShine.css";

const logoWrapperClass =
  "logo-shine flex min-h-[88px] min-w-[88px] items-center justify-center overflow-hidden rounded-2xl bg-[var(--bg-alt)] shadow-inner";

function alternateExtension(path: string): string | null {
  if (path.endsWith(".png")) return path.slice(0, -4) + ".jpg";
  if (path.endsWith(".jpg") || path.endsWith(".jpeg")) return path.replace(/\.jpe?g$/i, "") + ".png";
  return null;
}

export function EducationLogo({ src, alt }: { src: string; alt: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  useLogoShine(wrapperRef);

  const [error, setError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(src);
  const [triedAlternate, setTriedAlternate] = useState(false);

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
      <div ref={wrapperRef} className={logoWrapperClass}>
        <span className="text-heading text-3xl font-bold opacity-30" aria-hidden>
          {alt.charAt(0)}
        </span>
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className={`${logoWrapperClass} p-1`}>
      <img
        src={currentSrc}
        alt={`${alt} logo`}
        className="max-h-16 w-auto object-contain object-center"
        onError={handleError}
        loading="lazy"
      />
    </div>
  );
}
