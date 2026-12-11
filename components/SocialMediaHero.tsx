"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiFacebook,
  FiInstagram,
  FiLinkedin,
} from "react-icons/fi";
import { useSectionReveal } from "@/components/social-media/useSectionReveal";
import { calendlyBookingUrl } from "@/lib/links";

const platforms = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/megan-manicom-authorstrategist/",
    Icon: FiLinkedin,
  },
];

export default function SocialMediaHero() {
  const sectionRef = useSectionReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      aria-labelledby="social-media-hero-title"
      className="relative isolate mt-[4.5rem] overflow-hidden bg-[#FFFFF3] px-5 py-14 sm:px-8 sm:py-16 md:mt-[5.625rem] lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(217,176,97,0.16)_0%,rgba(217,176,97,0)_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-48 h-[30rem] w-[30rem] rounded-full border border-[#D9B061]/20"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-16">
        <div className="relative z-10 max-w-2xl">
          <div data-reveal-item className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 rounded-full border-[3px] border-[#282828] bg-[#D9B061]"
            />
            <span className="urbanist text-sm font-medium tracking-[0.08em] text-[#777777] sm:text-base">
              Social media marketing
            </span>
          </div>

          <h1
            id="social-media-hero-title"
            data-reveal-item
            className="clash-display mt-5 max-w-2xl text-balance text-[clamp(2.75rem,6.4vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#282828]"
          >
            I help your ideas find their people.
          </h1>

          <p
            data-reveal-item
            className="urbanist mt-6 max-w-xl text-base leading-[1.8] text-[#666666] sm:text-lg"
          >
            I bring strategy, content, and campaign management together to help
            authors and businesses build a social presence with purpose.
          </p>

          <div data-reveal-item className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={calendlyBookingUrl}
              className="urbanist group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#282828] py-1.5 pl-5 pr-1.5 text-sm font-medium text-white shadow-[0_0.75rem_1.5rem_rgba(40,40,40,0.16)] transition-colors hover:bg-[#3A3A3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282828]"
            >
              Plan My Social Media
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D9B061] text-[#282828] transition-transform group-hover:translate-x-0.5">
                <FiArrowUpRight aria-hidden="true" size={17} />
              </span>
            </Link>
            <Link
              href="#creative-work"
              className="urbanist inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#D5D0C5] px-5 text-sm font-medium text-[#282828] transition-colors hover:border-[#282828] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282828]"
            >
              See My Social Media Work
              <FiArrowDown aria-hidden="true" size={16} />
            </Link>
          </div>

          <div
            data-reveal-item
            className="mt-9 border-t border-[#E5E1D8] pt-5"
          >
            <p className="urbanist text-xs font-medium uppercase tracking-[0.13em] text-[#88847D]">
              Where I help you show up
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {platforms.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  className="urbanist inline-flex items-center gap-2 rounded-full border border-[#E7E1D5] bg-white/70 px-3.5 py-2 text-sm text-[#4F4F4F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#282828]"
                >
                  <Icon
                    aria-hidden="true"
                    size={15}
                    className="text-[#946A24]"
                  />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          data-reveal-item
          className="relative mx-auto w-full max-w-[34rem] lg:justify-self-end"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-[8%] bottom-[7%] top-[5%] rounded-[48%_48%_2rem_2rem] bg-[#EAD8B5]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-2 top-[13%] h-24 w-24 rounded-full border border-[#946A24]/30 sm:-right-5 sm:h-32 sm:w-32"
          />

          <div className="relative mx-auto aspect-[0.88/1] w-full max-w-[31rem]">
            <Image
              src="/9415e7633ca7fb19f274a37c18a548db84e9b88d.webp"
              alt="Megan Manicom"
              fill
              preload
              sizes="(min-width: 1024px) 43vw, (min-width: 640px) 75vw, 92vw"
              className="object-contain object-bottom drop-shadow-[0_1rem_1.5rem_rgba(40,40,40,0.12)]"
            />
          </div>

          <div className="relative mx-auto -mt-1 flex max-w-[31rem] items-center justify-between gap-4 rounded-2xl border border-[#E8E1D4] bg-white px-5 py-4 shadow-[0_0.75rem_2rem_rgba(40,40,40,0.08)] sm:px-6">
            <div>
              <p className="clash-display text-xl font-medium text-[#282828]">
                Megan Manicom
              </p>
              <p className="urbanist mt-1 text-sm text-[#777777]">
                Social media strategist
              </p>
            </div>
            <span
              aria-hidden="true"
              className="clash-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D9B061] text-sm font-semibold text-[#282828]"
            >
              MM
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
