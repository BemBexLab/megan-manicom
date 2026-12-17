"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { emailMailtoHref } from "@/lib/links";

type PageHeroProps = {
  heading: string;
  text: string;
  buttonLabel: string;
};

export default function PageHero({
  heading,
  text,
  buttonLabel,
}: PageHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const timeline = gsap.timeline({ delay: 0.08 });

        timeline
          .from("[data-pagehero-heading]", {
            y: 22,
            autoAlpha: 0,
            duration: 0.65,
            ease: "power3.out",
          })
          .from(
            "[data-pagehero-copy]",
            {
              y: 14,
              autoAlpha: 0,
              duration: 0.5,
              ease: "power2.out",
            },
            "-=0.35",
          )
          .from(
            "[data-pagehero-cta]",
            {
              y: 10,
              autoAlpha: 0,
              duration: 0.45,
              ease: "power2.out",
            },
            "-=0.25",
          );
      }, section);

      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="page-hero-title"
      className="relative isolate mt-[4.5rem] flex min-h-[24rem] w-full items-center overflow-hidden bg-white px-5 py-12 sm:px-8 sm:py-16 md:mt-[6.5rem] md:py-20 min-[900px]:px-10 min-[900px]:py-[clamp(4rem,7vw,6.5rem)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[58%] z-0 h-[280%] w-[160%] -translate-x-1/2 rounded-[50%] bg-[#F8F8F8]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <header className="mx-auto w-full">
          <h1
            id="page-hero-title"
            data-pagehero-heading
            className="clash-display whitespace-pre-line text-balance text-[clamp(2.25rem,8.5vw,3.5rem)] font-medium leading-[1.12] text-[#282828] sm:text-[clamp(2.75rem,6vw,3.75rem)] min-[900px]:text-[clamp(3rem,5.2vw,5rem)] min-[900px]:leading-[1.15]"
          >
            {heading}
          </h1>
          <p
            data-pagehero-copy
            className="urbanist mx-auto mt-4 max-w-[42rem] text-base leading-[1.7] text-[#777777] sm:mt-5 sm:text-[1.0625rem] min-[900px]:mt-6 min-[900px]:max-w-[44rem] min-[900px]:text-lg"
          >
            {text}
          </p>
          <Link
            href={emailMailtoHref}
            data-pagehero-cta
            className="urbanist group mx-auto mt-5 inline-flex min-h-[2.75rem] items-center justify-center gap-[0.375rem] whitespace-nowrap rounded-full bg-[#282828] py-1.5 pl-3.5 pr-1.5 text-[0.875rem] leading-none font-normal text-[#D9B061] shadow-[0_0.375rem_0.75rem_rgba(0,0,0,0.2)] transition-all duration-200 hover:bg-[#D9B061] hover:text-[#282828] hover:shadow-[0_0.5625rem_1.125rem_rgba(0,0,0,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a36e3d] sm:mt-6 min-[900px]:min-h-[3rem] min-[900px]:px-4 min-[900px]:text-base"
          >
            {buttonLabel}
            <span className="flex h-[1.875rem] w-[1.875rem] shrink-0 items-center justify-center rounded-full bg-[#D9B061] text-[#282828] transition-colors duration-200 group-hover:bg-[#282828] group-hover:text-[#D9B061] min-[900px]:h-9 min-[900px]:w-9">
              <FiArrowUpRight
                data-button-arrow="up-right"
                aria-hidden="true"
                size="1.125rem"
                className="min-[900px]:h-[65%] min-[900px]:w-[65%]"
              />
            </span>
          </Link>
        </header>
      </div>
    </section>
  );
}
