"use client";

import { useEffect, useId, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowUpRight, FiFilm } from "react-icons/fi";
import { calendlyBookingUrl } from "@/lib/links";

export type VideoTestimonial = {
  id: string;
  name: string;
  project: string;
  quote: string;
  videoSrc: string;
  posterSrc?: string;
  captionsSrc?: string;
};

type VideoTestimonialsProps = {
  videos?: VideoTestimonial[];
};

export default function VideoTestimonials({
  videos = [],
}: VideoTestimonialsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingId = useId();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              once: true,
            },
          })
          .from("[data-video-heading]", {
            y: 18,
            autoAlpha: 0,
            duration: 0.55,
            ease: "power2.out",
          })
          .from(
            "[data-video-panel]",
            {
              y: 22,
              autoAlpha: 0,
              duration: 0.65,
              ease: "power2.out",
            },
            "-=0.24",
          );
      }, section);

      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="section-spacing w-full bg-[#F5F2EB] px-5 sm:px-[5.1%]"
    >
      <div className="mx-auto w-full max-w-6xl">
        <header data-video-heading className="mb-7 max-w-3xl sm:mb-9">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 rounded-full border-[3px] border-[#282828] bg-[#D9B061]"
            />
            <p className="urbanist text-sm font-medium text-[#765A2D] sm:text-base">
              Video testimonials
            </p>
          </div>
          <h2
            id={headingId}
            className="clash-display mt-3 text-balance text-[2rem] font-medium leading-[1.15] text-[#282828] sm:text-[clamp(2.25rem,4.2vw,3.5rem)]"
          >
            Hear the stories in their own words.
          </h2>
          <p className="urbanist mt-3 max-w-2xl text-base leading-[1.7] text-[#666666]">
            Every book and business has a story behind it. I’m glad to make
            space here for clients to share what it was like to work together.
          </p>
        </header>

        {videos.length === 0 ? (
          <div
            data-video-panel
            className="grid overflow-hidden rounded-[1.5rem] border border-[#E5DED1] bg-white shadow-[0_1.25rem_3rem_rgba(40,40,40,0.08)] lg:grid-cols-[1.05fr_0.95fr]"
          >
            <div
              aria-hidden="true"
              className="relative flex min-h-[17rem] items-center justify-center overflow-hidden bg-[#282828] px-6 py-12 sm:min-h-[21rem] lg:min-h-[25rem]"
            >
              <div className="absolute -left-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
              <div className="absolute -bottom-36 -right-20 h-96 w-96 rounded-full border border-[#D9B061]/25" />
              <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D9B061]/10 blur-3xl" />

              <div className="relative flex flex-col items-center text-center">
                <span className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-[#D9B061]/50 bg-white/5 text-[#D9B061]">
                  <FiFilm aria-hidden="true" size={30} strokeWidth={1.5} />
                </span>
                <p className="clash-display mt-5 text-2xl font-medium text-white sm:text-3xl">
                  Stories in the making
                </p>
                <span className="urbanist mt-3 rounded-full border border-white/15 px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-white/65">
                Video stories coming soon
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-11">
              <p className="urbanist text-xs font-semibold uppercase tracking-[0.16em] text-[#946A24]">
                A space for client stories
              </p>
              <h3 className="clash-display mt-3 text-[1.75rem] font-medium leading-[1.2] text-[#282828] sm:text-[2.25rem]">
                I want you to hear their experiences in their own words.
              </h3>
              <p className="urbanist mt-4 text-base leading-[1.75] text-[#666666]">
                I’ll add video testimonials here as clients choose to share
                their stories. For now, you can read the author note below or
                tell me about your own project.
              </p>
              <Link
                href={calendlyBookingUrl}
                className="urbanist group mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#D9B061] py-1.5 pl-4 pr-1.5 text-sm font-medium text-[#282828] transition-colors hover:bg-[#CFA657] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282828]"
              >
                Tell Me About Your Project
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#282828] text-[#D9B061]">
                  <FiArrowUpRight
                    data-button-arrow="up-right"
                    aria-hidden="true"
                    size={16}
                  />
                </span>
              </Link>
            </div>
          </div>
        ) : (
          <div
            data-video-panel
            className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {videos.map((video) => (
              <article
                key={video.id}
                className="overflow-hidden rounded-[1.25rem] border border-[#E5DED1] bg-white shadow-[0_1rem_2.5rem_rgba(40,40,40,0.07)]"
              >
                <div className="relative aspect-video overflow-hidden bg-[#282828]">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={video.posterSrc}
                    aria-label={`Video testimonial from ${video.name}`}
                    className="absolute inset-0 h-full w-full object-cover"
                  >
                    <source src={video.videoSrc} />
                    {video.captionsSrc && (
                      <track
                        kind="captions"
                        src={video.captionsSrc}
                        srcLang="en"
                        label="English captions"
                        default
                      />
                    )}
                    Your browser does not support the video element.
                  </video>
                </div>
                <div className="p-5 sm:p-6">
                  <blockquote className="clash-display text-lg leading-[1.5] text-[#333333]">
                    &ldquo;{video.quote}&rdquo;
                  </blockquote>
                  <footer className="mt-5 border-t border-[#E7E4DE] pt-4">
                    <p className="urbanist font-medium text-[#282828]">
                      {video.name}
                    </p>
                    <p className="urbanist mt-1 text-sm text-[#777777]">
                      {video.project}
                    </p>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
