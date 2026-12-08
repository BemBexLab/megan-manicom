"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { calendlyBookingUrl } from "@/lib/links";

const projects = [
  {
    title: "Dreams From My Grandfather",
    image: "/A.D-Bradley-2-1-rmb2b7umq4sh848agcn1u43quxocd9dl8nfiepk9vk.png",
    alt: "Dreams From My Grandfather by A. D. Bradley book cover",
  },
  {
    title: "God Carried Me",
    image: "/Group-33-rmb2b9qb3sv1vc5k5dgaz3mo1pf2snl1wwqhd9hhj4.png",
    alt: "God Carried Me and additional book cover designs",
  },
  {
    title: "Faith Over Feelings",
    image: "/image-95-rmb2bcjtoaywu61gowo6okx1tv16fqw8xaoxt3db0g.png",
    alt: "Faith Over Feelings and additional book cover designs",
  },
  {
    title: "LAFLAPS",
    image: "/Laflaps-2-rmb0yhvsha3ffr00yah7lepmdxtfe1ygji3gwdswe8.png",
    alt: "Laflaps: Living a Fruitful Life After Prison System book cover",
  },
  {
    title: "The Adventure of Scott and Lenny",
    image: "/Leonard-2-1-rmb2bao5amwc6y46zvuxjle4n3ag0cos91dyujg3cw.png",
    alt: "The Adventure of Scott and Lenny book cover",
  },
  {
    title: "Through the Eye of the Storm",
    image: "/The-Storm-2-rmb0yg043m0usj2r99nygf6p762oynqzv8shxtvoqo.png",
    alt: "Through the Eye of the Storm book cover",
  },
];

function ProjectCard({
  project,
  slider,
}: {
  project: (typeof projects)[number];
  slider: boolean;
}) {
  const isFeaturedProject = project.title === "LAFLAPS";

  return (
    <article
      data-portfolio-card
      className={`flex min-w-0 shrink-0 snap-start flex-col ${
        slider
          ? "w-[84vw] sm:w-[46vw] md:w-[42vw] lg:w-[31vw] xl:w-[28vw] 2xl:w-[24rem]"
          : "w-[78vw] sm:w-[42vw] lg:w-auto"
      }`}
    >
      <div className="flex h-[15.625rem] items-center justify-center rounded-[0.75rem] border border-[#E7E5DF] bg-[#EEEDE8] px-7 py-7 sm:h-[16.875rem] lg:h-[17.5rem]">
        <div className="relative h-full w-full max-w-[17.5rem]">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            sizes="(min-width: 1578px) 17.75vw, (min-width: 640px) 280px, 65vw"
            className="object-contain drop-shadow-[0_0.5rem_0.5rem_rgba(40,40,40,0.12)]"
          />
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <h3 className="clash-display text-[1.25rem] font-medium leading-[1.2] text-[#282828]">
          {project.title}
        </h3>
      </div>
      <Link
        href={isFeaturedProject ? "/work/sub-work" : calendlyBookingUrl}
        className="urbanist group mt-auto inline-flex w-fit items-center gap-3 pt-4 text-[0.8125rem] font-medium text-[#282828] transition-colors hover:text-[#8A6A35] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a36e3d]"
      >
        {isFeaturedProject ? "See How I Designed This Cover" : "Ask Me About Similar Work"}
        <FiArrowRight data-button-arrow="right" aria-hidden="true" className="text-[1rem] text-[#A87932]" />
      </Link>
    </article>
  );
}

export default function Projects({ slider = false }: { slider?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const scrollProjects = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const firstCard = carousel.querySelector<HTMLElement>("[data-portfolio-card]");
    const gap = Number.parseFloat(window.getComputedStyle(carousel).columnGap) || 20;
    const distance = firstCard
      ? firstCard.getBoundingClientRect().width + gap
      : carousel.clientWidth * 0.8;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    carousel.scrollBy({
      left: distance * direction,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const updateControls = () => {
      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      setCanScrollPrevious(carousel.scrollLeft > 2);
      setCanScrollNext(carousel.scrollLeft < maxScroll - 2);
    };

    updateControls();
    carousel.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);

    return () => {
      carousel.removeEventListener("scroll", updateControls);
      window.removeEventListener("resize", updateControls);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const header = section.querySelector("[data-portfolio-header]");
        const cards = section.querySelectorAll("[data-portfolio-card]");
        const button = section.querySelector("[data-portfolio-cta]");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        });

        if (header) {
          timeline.from(header, {
            y: 20,
            autoAlpha: 0,
            duration: 0.6,
            ease: "power2.out",
          });
        }

        if (cards.length) {
          timeline.from(
            cards,
            {
              y: 26,
              autoAlpha: 0,
              duration: 0.55,
              stagger: 0.12,
              ease: "power2.out",
            },
            "-=0.25",
          );
        }

        if (button) {
          timeline.from(
            button,
            {
              y: 10,
              autoAlpha: 0,
              duration: 0.4,
              ease: "power2.out",
            },
            "-=0.2",
          );
        }
      }, section);

      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-spacing w-full bg-[#F7F7F7] px-4 sm:px-6 lg:px-[5%]">
      <div className="mx-auto w-full">
        <header data-portfolio-header className="mb-8 flex flex-col gap-5 border-b border-[#D9D9D5] pb-7 sm:mb-10 sm:pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-5xl">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-4 w-4 rounded-full border-3 border-[#282828] bg-[#D9B061]"
            />
            <span className="urbanist text-[1rem] font-light text-[#777777]">
              Selected Projects
            </span>
          </div>
          <h2 className="clash-display mt-3 max-w-full break-words text-balance text-[2rem] font-medium leading-[1.1] text-[#282828] sm:text-[clamp(2.25rem,4.2vw,3.5rem)]">
            I Design Book Covers with Purpose.
          </h2>
          <p className="urbanist mt-3 max-w-2xl text-base leading-[1.7] text-[#777777]">
            Every title calls for a different visual approach. Here are selected covers I’ve designed to communicate a book&apos;s subject and tone clearly to potential readers.
          </p>
          </div>
          {slider ? (
            <div className="flex shrink-0 items-center justify-between gap-4 lg:flex-col lg:items-end lg:gap-3">
              <p className="urbanist text-sm tracking-wide text-[#777777] sm:text-base">BOOK COVERS I’VE DESIGNED</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous projects"
                  aria-controls="projects-slider"
                  onClick={() => scrollProjects(-1)}
                  disabled={!canScrollPrevious}
                  className="grid h-11 w-11 place-items-center rounded-full border border-[#282828]/20 bg-white text-[#282828] transition-colors hover:border-[#282828] hover:bg-[#282828] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A87932]"
                >
                  <FiArrowLeft data-button-arrow="left" aria-hidden="true" size="1.25rem" />
                </button>
                <button
                  type="button"
                  aria-label="Next projects"
                  aria-controls="projects-slider"
                  onClick={() => scrollProjects(1)}
                  disabled={!canScrollNext}
                  className="grid h-11 w-11 place-items-center rounded-full border border-[#282828]/20 bg-white text-[#282828] transition-colors hover:border-[#282828] hover:bg-[#282828] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A87932]"
                >
                  <FiArrowRight data-button-arrow="right" aria-hidden="true" size="1.25rem" />
                </button>
              </div>
            </div>
          ) : (
            <p className="urbanist shrink-0 text-base tracking-wide text-[#777777]">BOOK COVERS I’VE DESIGNED</p>
          )}
        </header>

        <div
          id={slider ? "projects-slider" : undefined}
          ref={slider ? carouselRef : undefined}
          role="region"
          aria-label="Portfolio projects"
          tabIndex={0}
          className={
            slider
              ? "scrollbar-hidden -mx-4 flex snap-x snap-mandatory scroll-px-4 scroll-smooth gap-5 overflow-x-auto overscroll-x-contain px-4 pb-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B061] sm:-mx-6 sm:scroll-px-6 sm:gap-6 sm:px-6 lg:mx-0"
              : "-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto overscroll-x-contain px-4 pb-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B061] [scrollbar-width:thin] sm:-mx-6 sm:scroll-px-6 sm:gap-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-x-7 lg:gap-y-10 lg:overflow-visible lg:p-0"
          }
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} slider={slider} />
          ))}
        </div>

        <div className="mt-9 flex flex-col items-center justify-between gap-5 border-t border-[#D9D9D5] pt-7 text-center sm:mt-10 sm:flex-row sm:text-left">
          <p className="clash-display text-base font-medium text-[#282828]">Have a story you’d like me to help bring to life?</p>
          <a
            href={calendlyBookingUrl}
            data-portfolio-cta
            className="urbanist inline-flex items-center gap-2 rounded-full bg-[#D9B061] py-1.5 pl-4 pr-1.5 text-[1rem] font-medium text-[#282828] shadow-[0_0.5rem_1rem_rgba(0,0,0,0.2)] transition-all duration-200 hover:bg-accent-hover hover:shadow-[0_0.6875rem_1.25rem_rgba(0,0,0,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282828] "
          >
            Plan Your Book Cover
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#282828] text-lg leading-none text-[#D9B061]">
              <FiArrowUpRight data-button-arrow="up-right" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
