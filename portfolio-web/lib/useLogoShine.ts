"use client";

import { type RefObject, useEffect } from "react";

/**
 * Sets --pointer-angle on the element based on pointer position relative to
 * the element's center. Used with CSS mask for the "masked inset border shine" effect.
 */
export function useLogoShine(elementRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const calculateAngle = (event: PointerEvent) => {
      const el = elementRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = event.clientX - centerX;
      const deltaY = event.clientY - centerY;
      const angleRadians = Math.atan2(deltaY, deltaX);
      let angleDegrees = (angleRadians * 180) / Math.PI;
      angleDegrees = (angleDegrees + 90 + 360) % 360;
      el.style.setProperty("--pointer-angle", angleDegrees.toFixed(2));
    };

    document.addEventListener("pointermove", calculateAngle);
    return () => document.removeEventListener("pointermove", calculateAngle);
  }, [elementRef]);
}
