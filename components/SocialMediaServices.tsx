"use client";

import Link from "next/link";
import {
  FiArrowUpRight,
  FiCalendar,
  FiMessageCircle,
  FiPenTool,
  FiShare2,
  FiTarget,
  FiTrendingUp,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { useSectionReveal } from "@/components/social-media/useSectionReveal";
import { calendlyBookingUrl } from "@/lib/links";

const services: {
  title: string;
  description: string;
  detail: string;
  Icon: IconType;
}[] = [
  {
    title: "Social media management",
    description:
      "I keep your channels active with a clear publishing rhythm and coordinated day-to-day support.",
    detail: "Planning · Publishing · Channel coordination",
    Icon: FiShare2,
  },
  {
    title: "Content creation & design",
    description:
      "I create social posts and campaign assets that carry your message clearly across formats.",
    detail: "Captions · Graphics · Carousels · Campaign assets",
    Icon: FiPenTool,
  },
  {
    title: "Social media strategy",
    description:
      "I set a direction around your audience, offer, voice, content themes, and goals.",
    detail: "Audience · Positioning · Content themes",
    Icon: FiTarget,
  },
  {
    title: "Paid advertising campaigns",
    description:
      "I plan, create, set up, and manage paid campaigns with your agreed objective in view.",
    detail: "Creative · Campaign setup · Monitoring",
    Icon: FiTrendingUp,
  },
  {
    title: "Content calendars & scheduling",
    description:
      "I make upcoming content visible, organized, and easier to review and publish on time.",
    detail: "Calendars · Approvals · Scheduling",
    Icon: FiCalendar,
  },
  {
    title: "Audience engagement & visibility",
    description:
      "I support meaningful interaction and help build a recognizable, consistent presence over time.",
    detail: "Community · Conversation · Brand visibility",
    Icon: FiMessageCircle,
  },
];

export default function SocialMediaServices() {
  const sectionRef = useSectionReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="social-services"
      aria-labelledby="social-services-heading"
      className="section-spacing w-full bg-white px-5 sm:px-[5.1%]"
    >
      <div className="mx-auto w-full max-w-6xl">
        <header data-reveal-item className="mb-8 max-w-3xl sm:mb-10">
          <p className="urbanist text-sm font-medium text-[#946A24] sm:text-base">
            Services overview
          </p>
          <h2
            id="social-services-heading"
            className="clash-display mt-2 text-balance text-[2rem] font-medium leading-[1.15] text-[#282828] sm:text-[clamp(2.25rem,4.2vw,3.5rem)]"
          >
            The right support for your next stage.
          </h2>
          <p className="urbanist mt-3 max-w-2xl text-base leading-[1.7] text-[#666666]">
            You can choose one service or bring the pieces together into a
            social media plan I shape around your goals and capacity.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, description, detail, Icon }) => (
            <article
              key={title}
              data-reveal-item
              className="rounded-[1.2rem] border border-[#E7E4DE] bg-[#FBFAF7] p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F0E8D8] text-[#765A2D]">
                <Icon aria-hidden="true" size={20} strokeWidth={1.7} />
              </span>
              <h3 className="clash-display mt-5 text-xl font-medium leading-[1.25] text-[#282828]">
                {title}
              </h3>
              <p className="urbanist mt-2 text-sm leading-[1.7] text-[#6E6E6E]">
                {description}
              </p>
              <p className="urbanist mt-4 border-t border-[#E7E3DA] pt-3 text-xs leading-[1.6] text-[#8A867F]">
                {detail}
              </p>
            </article>
          ))}
        </div>

        <div
          data-reveal-item
          className="mt-8 flex flex-col gap-4 rounded-[1.4rem] bg-[#282828] p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-7"
        >
          <div>
            <p className="urbanist text-xs font-medium uppercase tracking-[0.14em] text-[#D9B061]">
              Ready to make a plan?
            </p>
            <p className="clash-display mt-1 text-xl font-medium text-white sm:text-2xl">
              Start with the goal you want your content to support.
            </p>
          </div>
          <Link
            href={calendlyBookingUrl}
            className="urbanist group inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full bg-[#D9B061] py-1.5 pl-4 pr-1.5 text-sm font-medium text-[#282828] transition-colors hover:bg-[#CFA657] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
              Tell Me About Your Social Goals
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#282828] text-[#D9B061]">
              <FiArrowUpRight
                aria-hidden="true"
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
