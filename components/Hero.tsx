"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { emailMailtoHref } from "@/lib/links";
import heroPortrait from "../public/9415e7633ca7fb19f274a37c18a548db84e9b88d.webp";
import "./Hero.css";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const timeline = gsap.timeline({ delay: 0.1 });

        timeline
          .from("[data-hero-title] span", {
            y: 28,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
          })
          .from(
            "[data-hero-portrait-reveal]",
            {
              y: 24,
              autoAlpha: 0,
              duration: 0.8,
              ease: "power2.out",
            },
            "-=0.45",
          )
          .from(
            "[data-hero-intro]",
            {
              y: 18,
              autoAlpha: 0,
              duration: 0.6,
              ease: "power2.out",
            },
            "-=0.4",
          );

        const parallax = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        parallax
          .to("[data-hero-title]", { yPercent: -2, ease: "none" })
          .to("[data-hero-portrait]", { yPercent: -3.5, ease: "none" }, 0)
          .to("[data-hero-intro]", { yPercent: -2, ease: "none" }, 0)
          .to(".hero-arc", { yPercent: -5, ease: "none" }, 0);
      }, section);

      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} className="hero-section pb-12 md:pb-16" aria-labelledby="hero-title">
      <div className="hero-frame">
        <div className="hero-arc" aria-hidden="true" />
        <h1 id="hero-title" data-hero-title className="hero-title text-[#282828] clash-display">
          <span>MEGAN</span>
          <span>MANICOM</span>
        </h1>

        <div className="hero-portrait" data-hero-portrait>
          <div className="hero-portrait-reveal" data-hero-portrait-reveal>
            <Image
              src={heroPortrait}
              alt="Megan Manicom"
              sizes="(min-width: 1024px) 46vw, (min-width: 640px) 50vw, 100vw"
              className="hero-portrait-image"
              preload
            />
          </div>
        </div>

        <div className="hero-intro urbanist" data-hero-intro>
          <p className="text-base">
            I’ve spent more than a decade helping authors build visibility and
            have supported 120+ eBook publications. I also work with coaches,
            speakers, and businesses to bring books and content to the people
            they want to reach.
          </p>
          <Link href={emailMailtoHref} className="hero-cta group">
            Tell Me About Your Project
            <span className="hero-cta-icon">
              <FiArrowUpRight data-button-arrow="up-right" aria-hidden="true" size="1.125rem" />
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}
