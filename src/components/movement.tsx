"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Movement() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-content > *", {
        y: 20,
        opacity: 0,
        stagger: 0.09,
        duration: 0.65,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 24,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
          clearProps: "transform",
        });
      });
      if (document.querySelector(".timeline-list")) {
        gsap.fromTo(
          ".timeline-progress",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".timeline-list",
              start: "top 72%",
              end: "bottom 65%",
              scrub: true,
            },
          },
        );
      }
    });
    media.add(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
      () => {
        if (document.querySelector(".hero-media")) {
          gsap.to(".hero-media", {
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      },
    );
    return () => media.revert();
  }, []);
  return null;
}
