"use client";

import { useEffect, useRef, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useTheme } from "./ThemeProvider";
import "./ParallaxHero.css";

const LAYER_MOVEMENT = [
  { layer: "1", yPercent: 70 },
  { layer: "2", yPercent: 55 },
  { layer: "3", yPercent: 40 },
];

// Header backgrounds: light/light-header.webp, dark/dark-header.webp (public/images/)
const HERO_IMG = { light: "/images/light-header.webp", dark: "/images/dark-header.webp" };

export function ParallaxHero() {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const heroSrc = theme === "dark" ? HERO_IMG.dark : HERO_IMG.light;
  const parallaxLayers = useMemo(
    () => [
      { src: heroSrc, layer: "1" },
      { src: heroSrc, layer: "2" },
    ],
    [heroSrc]
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      gsap.ticker.remove(tickerCallback);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  useEffect(() => {
    if (!triggerRef.current) return;

    const triggerElement = triggerRef.current;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerElement,
        start: "0% 0%",
        end: "100% 0%",
        scrub: 0,
      },
    });

    LAYER_MOVEMENT.forEach((layerObj, idx) => {
      const elements = triggerElement.querySelectorAll(
        `[data-parallax-layer="${layerObj.layer}"]`
      );
      if (elements.length) {
        tl.to(
          elements,
          {
            yPercent: layerObj.yPercent,
            ease: "none",
          },
          idx === 0 ? undefined : "<"
        );
      }
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="parallax-hero">
      <section className="parallax-hero__header" aria-label="Hero">
        <div className="parallax-hero__visuals">
          <div className="parallax-hero__black-line" aria-hidden />
          <div ref={triggerRef} data-parallax-layers className="parallax-hero__layers">
            {parallaxLayers.map(({ src, layer }) => (
              <img
                key={layer}
                src={src}
                loading="eager"
                width={800}
                height={600}
                data-parallax-layer={layer}
                alt=""
                className="parallax-hero__layer-img"
              />
            ))}
            <div data-parallax-layer="3" className="parallax-hero__layer-title">
              <h2 className="parallax-hero__title">Shailesh Kumar</h2>
              <p className="parallax-hero__tagline">
                From scale to systems—data, automation, impact.
              </p>
            </div>
          </div>
          <div className="parallax-hero__fade" aria-hidden />
        </div>
      </section>
    </div>
  );
}
