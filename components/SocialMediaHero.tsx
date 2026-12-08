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
  { label: "Instagram", Icon: FiInstagram },
  { label: "Facebook", Icon: FiFacebook },
  { label: "LinkedIn", Icon: FiLinkedin },
];

export default function SocialMediaHero() {
  const sectionRef = useSectionReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      aria-labelledby="social-media-hero-title"
      className="relative isolate mt-[4.5rem] overflow-hidden bg-[#FFFFF3] px-5 py-14 sm:px-8 md:mt-[5.625rem] lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[32rem] w-[32rem] rounded-full bg-[#D9B061]/10 blur-3xl"
      />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:gap-14">
        <div className="relative z-10">
          <div data-reveal-item className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-4 w-4 rounded-full border-3 border-[#282828] bg-[#D9B061]"
            />
            <span className="urbanist text-sm text-[#777777] sm:text-base">
              Social media marketing
            </span>
          </div>
          <h1
            id="social-media-hero-title"
            data-reveal-item
            className="clash-display mt-4 text-balance text-[clamp(2.65rem,7.2vw,5.5rem)] font-medium leading-[1.05] text-[#282828]"
          >
            I create social media plans that move your work forward.
          </h1>
          <p
            data-reveal-item
            className="urbanist mt-5 max-w-xl text-base leading-[1.75] text-[#666666] sm:text-lg"
          >
            I bring strategy, content, creative, and campaign management
            together to help authors and businesses connect with the people they
            want to reach.
          </p>

          <div data-reveal-item className="mt-7 flex flex-wrap gap-3">
            <Link
              href="#creative-work"
              className="urbanist group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#282828] py-1.5 pl-5 pr-1.5 text-sm font-medium text-[#D9B061] shadow-[0_0.5rem_1.25rem_rgba(40,40,40,0.16)] transition-colors hover:bg-[#3A3A3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282828]"
            >
              See My Social Media Work
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D9B061] text-[#282828]">
                <FiArrowDown aria-hidden="true" size={17} />
              </span>
            </Link>
            <Link
              href={calendlyBookingUrl}
              className="urbanist inline-flex min-h-12 items-center gap-2 rounded-full border border-[#CFCBC2] px-5 text-sm font-medium text-[#282828] transition-colors hover:border-[#282828] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282828]"
            >
              Plan My Social Media
              <FiArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>

          <div
            data-reveal-item
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E5E1D8] pt-5"
          >
            <span className="urbanist text-xs font-medium uppercase tracking-[0.13em] text-[#88847D]">
              Channel options
            </span>
            {platforms.map(({ label, Icon }) => (
              <span
                key={label}
                className="urbanist inline-flex items-center gap-1.5 text-sm text-[#4F4F4F]"
              >
                <Icon aria-hidden="true" size={15} className="text-[#946A24]" />
                {label}
              </span>
            ))}
          </div>
        </div>

        <div data-reveal-item className="relative mx-auto w-full max-w-[38rem]">
          <div className="absolute -left-4 top-12 h-28 w-28 rounded-full border border-[#D9B061]/55 sm:-left-8" />
          <div className="relative overflow-hidden rounded-[1.65rem] border border-white bg-white p-2.5 shadow-[0_1.5rem_4rem_rgba(40,40,40,0.14)] sm:rounded-[2rem] sm:p-3.5">
            <div className="relative aspect-[1.05/1] overflow-hidden rounded-[1.2rem] bg-[#E9E7E0] sm:rounded-[1.55rem]">
              <Image
                src="/home/Rectangle 4.webp"
                alt="A feed-style collage of social media post designs"
                fill
                priority
                sizes="(min-width: 1024px) 44vw, (min-width: 640px) 82vw, 94vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/55 via-transparent to-transparent" />
              <p className="urbanist absolute bottom-5 left-5 right-5 text-sm font-medium leading-relaxed text-white sm:bottom-7 sm:left-7 sm:right-7 sm:text-base">
                I build a consistent presence around a clear message and a plan
                that fits the people you want to reach.
              </p>
            </div>
          </div>

          <div className="absolute -bottom-6 left-3 flex max-w-[17rem] items-center gap-3 rounded-2xl border border-[#E9E3D8] bg-white p-3.5 shadow-[0_1rem_2.5rem_rgba(40,40,40,0.14)] sm:-left-7 sm:bottom-8 sm:max-w-[19rem] sm:p-4">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[#ECEAE5]">
              <Image
                src="/3d10acc26a868a5485f246941722d40e2d5993dc.webp"
                alt=""
                fill
                sizes="48px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <p className="urbanist text-sm font-semibold text-[#282828]">
                Megan Manicom
              </p>
              <p className="urbanist mt-0.5 text-xs text-[#777777]">
                Strategy · Creative · Management
              </p>
            </div>
          </div>

          <div className="absolute -right-1 -top-5 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-[#D9B061] text-[#282828] shadow-[0_0.75rem_1.5rem_rgba(40,40,40,0.16)] sm:-right-5 sm:-top-6 sm:h-[5.5rem] sm:w-[5.5rem]">
            <span className="clash-display text-center text-[0.62rem] font-semibold uppercase leading-[1.25] tracking-[0.1em] sm:text-[0.7rem]">
              Plan
              <br />
              Create
              <br />
              Connect
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
