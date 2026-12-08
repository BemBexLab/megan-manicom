"use client";

import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { useSectionReveal } from "@/components/social-media/useSectionReveal";

const creativeSamples = [
  {
    label: "Content direction",
    title: "Start with the message",
    description:
      "A content strategy visual that brings the goal, audience, and plan into one clear direction.",
    image: "/0c2c7797fabb6552fe2de813d20747ddd623d7db.webp",
    alt: "Social content strategy concept displayed on a laptop",
    imageClass: "object-cover object-center",
  },
  {
    label: "Promotion creative",
    title: "Give an offer a visual moment",
    description:
      "An example of promotional artwork designed to make an offer easy to notice and understand.",
    image: "/547ad26614441f4e48ee3ef03e7b75e0bf59a408.webp",
    alt: "Tablet mockup showing a pink promotional campaign graphic",
    imageClass: "object-cover object-center",
  },
  {
    label: "Feed planning",
    title: "Make each post part of a whole",
    description:
      "A feed-style view of social post formats planned to work together across a channel.",
    image: "/home/Rectangle 4.webp",
    alt: "A grid of sample social media post designs arranged as a feed",
    imageClass: "object-cover object-center",
  },
];

export default function SocialCreativeWork() {
  const sectionRef = useSectionReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="creative-work"
      aria-labelledby="social-creative-heading"
      className="section-spacing w-full bg-white px-5 sm:px-[5.1%]"
    >
      <div className="mx-auto w-full max-w-6xl">
        <header data-reveal-item className="mb-8 max-w-3xl sm:mb-10">
          <p className="urbanist text-sm font-medium text-[#946A24] sm:text-base">
            Creative work &amp; advertisements
          </p>
          <h2
            id="social-creative-heading"
            className="clash-display mt-2 text-balance text-[2rem] font-medium leading-[1.15] text-[#282828] sm:text-[clamp(2.25rem,4.2vw,3.5rem)]"
          >
            Creative with a clear job to do.
          </h2>
          <p className="urbanist mt-3 max-w-2xl text-base leading-[1.7] text-[#666666]">
            A look at the message, visual, and format choices that help social
            content feel connected to a larger goal.
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {creativeSamples.map((sample) => (
            <article
              key={sample.title}
              data-reveal-item
              className="group flex min-w-0 flex-col overflow-hidden rounded-[1.25rem] border border-[#E7E3DA] bg-[#FBFAF7] transition-shadow duration-300 hover:shadow-[0_1rem_2.5rem_rgba(40,40,40,0.09)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#ECEAE5]">
                <Image
                  src={sample.image}
                  alt={sample.alt}
                  fill
                  sizes="(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 92vw"
                  className={`${sample.imageClass} transition-transform duration-500 group-hover:scale-[1.025]`}
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <span className="urbanist w-fit rounded-full bg-[#F0E8D8] px-3 py-1 text-xs font-medium text-[#765A2D]">
                  {sample.label}
                </span>
                <h3 className="clash-display mt-4 text-xl font-medium leading-[1.25] text-[#282828]">
                  {sample.title}
                </h3>
                <p className="urbanist mt-2 text-sm leading-[1.7] text-[#6E6E6E]">
                  {sample.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div
          data-reveal-item
          className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#E7E3DA] bg-[#F7F5EF] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
        >
          <p className="urbanist max-w-3xl text-sm leading-[1.7] text-[#666666]">
            Campaign context, client attribution, and before-and-after pairs are
            included when approved source material is available.
          </p>
          <a
            href="#campaign-strategy"
            className="urbanist group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#282828] underline decoration-[#D9B061] decoration-2 underline-offset-4 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282828]"
          >
            See the campaign approach
            <FiArrowUpRight
              aria-hidden="true"
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
