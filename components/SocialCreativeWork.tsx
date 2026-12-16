"use client";

import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { useSectionReveal } from "@/components/social-media/useSectionReveal";

type CreativeSample = {
  title: string;
  author: string;
  image: string;
};

const creativeSamples: CreativeSample[] = [
  {
    title: "Restoration of Judah, From Distractions to Dominion",
    author: "Dr. Ibrahim Dakubu",
    image: "https://cdnec.sanmin.com.tw/product_images/890/890549203.jpg",
  },
  {
    title: "The Quiet ReWrite: How Startups, AI and Cloud Are Rewriting Healthcare",
    author: "Srinivas Jonnalagedda",
    image: "https://cdnec.sanmin.com.tw/product_images/899/899697174.jpg",
  },
  {
    title:
      "Finding Purpose and Passion in Small Business: Inspiring Stories of Authentic American Heroes",
    author: "Stephen Sullivan",
    image: "https://cdnec.sanmin.com.tw/product_images/899/899804641.jpg",
  },
  {
    title: "The Spiral Protocol",
    author: "Ronnie Sacco",
    image: "https://cdnec.sanmin.com.tw/product_images/176/176467102.jpg",
  },
];

export default function SocialCreativeWork() {
  const sectionRef = useSectionReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="creative-work"
      aria-labelledby="social-creative-heading"
      className="section-spacing w-full bg-[#FBFAF7] px-5 sm:px-[5.1%]"
    >
      <div className="mx-auto w-full max-w-7xl">
        <header data-reveal-item className="mb-9 max-w-3xl sm:mb-12">
          <p className="urbanist text-sm font-medium text-[#946A24] sm:text-base">
            Selected books and reviews
          </p>
          <h2
            id="social-creative-heading"
            className="clash-display mt-2 text-balance text-[2rem] font-medium leading-[1.15] text-[#282828] sm:text-[clamp(2.25rem,4.2vw,3.5rem)]"
          >
            Stories made memorable at first glance.
          </h2>
          <p className="urbanist mt-3 max-w-2xl text-base leading-[1.7] text-[#666666]">
            A selection of covers and author projects from my creative work.
          </p>
        </header>

        <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {creativeSamples.map((sample, index) => (
            <article
              key={sample.title}
              data-reveal-item
              className="group flex min-w-0 flex-col rounded-[1.5rem] border border-[#E8E1D5] bg-white p-3 shadow-[0_0.5rem_1.75rem_rgba(46,38,24,0.045)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_1rem_2.25rem_rgba(46,38,24,0.11)]"
            >
              <div className="relative isolate aspect-[4/5] overflow-hidden rounded-[1.1rem] bg-[#ECE6DA]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(255,255,255,0.9),rgba(239,233,222,0.35)_55%,rgba(212,200,180,0.25))]"
                />
                <Image
                  src={sample.image}
                  alt={`${sample.title} book cover`}
                  fill
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                  className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.035]"
                />
              </div>
              <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-4 sm:pb-4">
                <p className="urbanist flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#946A24]">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-6 bg-[#D9B061]" />
                  <span>Featured work</span>
                </p>
                <h3 className="clash-display mt-3 text-[1.35rem] font-medium leading-[1.2] text-[#282828] sm:text-2xl">
                  {sample.title}
                </h3>
                <p className="urbanist mt-4 border-t border-[#EAE4D9] pt-3 text-sm text-[#6E6E6E]">
                  {sample.author}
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
            I shape each campaign around its audience, message, and goal, then
            choose creative that supports the intended action.
          </p>
          <a
            href="#campaign-strategy"
            className="urbanist group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#282828] underline decoration-[#D9B061] decoration-2 underline-offset-4 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282828]"
          >
            See How I Plan Campaigns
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
