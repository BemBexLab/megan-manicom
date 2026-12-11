"use client";

import {
  FiBarChart2,
  FiFacebook,
  FiImage,
  FiInstagram,
  FiLinkedin,
  FiSettings,
  FiTarget,
  FiUsers,
} from "react-icons/fi";
import { useSectionReveal } from "@/components/social-media/useSectionReveal";

const campaignSections = [
  {
    number: "01",
    title: "Objective",
    copy: "I define the action your campaign should support, such as awareness, engagement, traffic, or inquiries.",
    Icon: FiTarget,
  },
  {
    number: "02",
    title: "Audience & strategy",
    copy: "I match your message, audience, and channel to the offer and the people it is meant to reach.",
    Icon: FiUsers,
  },
  {
    number: "03",
    title: "Ad creative",
    copy: "I develop a mix of static graphics, carousels, and short-form content, with variations to learn what resonates.",
    Icon: FiImage,
  },
  {
    number: "04",
    title: "Setup & management",
    copy: "I organize your objective, audience, schedule, placements, budget, and tracking before monitoring delivery.",
    Icon: FiSettings,
  },
];

const platforms = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/megan-manicom-authorstrategist/",
    Icon: FiLinkedin,
  },
];

export default function CampaignStrategy() {
  const sectionRef = useSectionReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="campaign-strategy"
      aria-labelledby="campaign-strategy-heading"
      className="section-spacing w-full bg-[#282828] px-5 text-white sm:px-[5.1%]"
    >
      <div className="mx-auto w-full max-w-6xl">
        <header data-reveal-item className="mb-9 max-w-3xl sm:mb-12">
          <p className="urbanist text-sm font-medium text-[#E1BD74] sm:text-base">
            Campaign strategy &amp; results
          </p>
          <h2
            id="campaign-strategy-heading"
            className="clash-display mt-2 text-balance text-[2rem] font-medium leading-[1.15] text-white sm:text-[clamp(2.25rem,4.2vw,3.5rem)]"
          >
            I start every campaign with the outcome.
          </h2>
          <p className="urbanist mt-3 max-w-2xl text-base leading-[1.7] text-white/70">
            I use clear objectives to shape the audience, creative, setup, and
            measures that help us understand what is working.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {campaignSections.map(({ number, title, copy, Icon }) => (
            <article
              key={number}
              data-reveal-item
              className="rounded-[1.15rem] border border-white/10 bg-white/[0.045] p-5 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="urbanist text-xs font-semibold tracking-[0.12em] text-[#D9B061]">
                  {number}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D9B061]/15 text-[#E1BD74]">
                  <Icon aria-hidden="true" size={19} strokeWidth={1.7} />
                </span>
              </div>
              <h3 className="clash-display mt-5 text-xl font-medium text-white">
                {title}
              </h3>
              <p className="urbanist mt-2 text-sm leading-[1.7] text-white/65">
                {copy}
              </p>
            </article>
          ))}
        </div>

        <div
          data-reveal-item
          className="mt-5 grid gap-5 rounded-[1.25rem] border border-white/10 bg-[#343434] p-5 sm:p-7 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:p-8"
        >
          <div>
            <div className="flex items-center gap-2 text-[#D9B061]">
              <FiBarChart2 aria-hidden="true" size={18} />
              <p className="urbanist text-xs font-semibold uppercase tracking-[0.14em]">
                Results &amp; learning
              </p>
            </div>
            <h3 className="clash-display mt-3 text-2xl font-medium leading-[1.2] text-white sm:text-3xl">
              I review the numbers against the original goal.
            </h3>
          </div>
          <div className="lg:border-l lg:border-white/10 lg:pl-8">
            <p className="urbanist text-sm leading-[1.75] text-white/70 sm:text-base">
              I look at reach, engagement, clicks, or conversions, depending on
              the campaign objective. What I learn can guide the next creative
              and budget decisions. I share client-specific results only with
              approval.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {platforms.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  className="urbanist inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 text-xs text-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Icon aria-hidden="true" size={15} className="text-[#E1BD74]" />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          data-reveal-item
          className="mt-5 flex items-start gap-3 rounded-xl border border-[#D9B061]/20 bg-white/[0.035] px-4 py-4 sm:px-5"
        >
          <span
            aria-hidden="true"
            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#D9B061]"
          />
          <p className="urbanist text-xs leading-[1.65] text-white/60 sm:text-sm">
            I share client-specific campaigns and performance figures here
            only when I have permission.
          </p>
        </div>
      </div>
    </section>
  );
}
