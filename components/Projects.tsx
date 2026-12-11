"use client";

import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { calendlyBookingUrl } from "@/lib/links";

const projects = [
  {
    id: "book-01",
    title: "Tales of the Hippie Dippie Gardener",
    image: "https://m.media-amazon.com/images/I/71opV+x8R5L._SY425_.jpg",
    alt: "Tales of the Hippie Dippie Gardener",
    backdrop: "from-[#EFF2E7] to-[#ACBDA6]",
  },
  {
    id: "book-02",
    title: "El Color del Renacer",
    subtitle: "Memorias de Fe, Tierra y Renacimiento (Spanish Edition)",
    image: "https://m.media-amazon.com/images/I/51kKrXJP3ZL._SY522_.jpg",
    alt: "El Color del Renacer: Memorias de Fe, Tierra y Renacimiento (Spanish Edition)",
    backdrop: "from-[#F6EBD1] to-[#CDB481]",
  },
  {
    id: "book-03",
    title: "Fresh Paths Unfolding",
    subtitle: "Vera's Journey Continues",
    image: "https://m.media-amazon.com/images/I/81dKKg+R5EL._SY425_.jpg",
    alt: "Fresh Paths Unfolding: Vera's Journey Continues",
    backdrop: "from-[#F8E5DA] to-[#D4A18C]",
  },
  {
    id: "book-04",
    title: "LAFLAPS",
    subtitle: "Living a Fruitful Life After Prison System",
    image: "https://m.media-amazon.com/images/I/71juM83U+cL._SY466_.jpg",
    alt: "LAFLAPS: Living A Fruitful Life After Prison System",
    backdrop: "from-[#E8EDF2] to-[#A5B3C0]",
    caseStudyHref: "/work/sub-work",
  },
  {
    id: "book-05",
    title: "Forged in the Mountains",
    subtitle: "A Family's Resilience",
    image: "https://m.media-amazon.com/images/I/71+QHcaqVKL._SY466_.jpg",
    alt: "Forged in the Mountains: A Family's Resilience",
    backdrop: "from-[#EEE3D8] to-[#B49A84]",
  },
  {
    id: "book-06",
    title: "The Time Capsule",
    image: "https://m.media-amazon.com/images/I/613ypngHL7L._SY466_.jpg",
    alt: "THE TIME CAPSULE",
    backdrop: "from-[#EBEAF5] to-[#ACAED0]",
  },
  {
    id: "book-07",
    title: "Through the Eye of the Storm",
    image: "https://m.media-amazon.com/images/I/61HZcMSR5EL._SY522_.jpg",
    alt: "Through The Eye of The Storm",
    backdrop: "from-[#E4E8E7] to-[#A5B2AD]",
  },
  {
    id: "book-08",
    title: "God Carried Me",
    subtitle: "A Testament to Faith Through Life's Storms",
    image: "https://m.media-amazon.com/images/I/61SwnA42oIL._SY466_.jpg",
    alt: "God Carried Me: A Testament to Faith Through Life's Storms",
    backdrop: "from-[#F2E9DF] to-[#C4A994]",
  },
];

const carouselButtonClassName =
  "grid size-11 shrink-0 place-items-center rounded-full border border-[#BDB09D] bg-[#FFFCF6] text-[#292620] enabled:hover:border-[#D9B061] enabled:hover:bg-[#D9B061] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#785727] disabled:opacity-40";

function ProjectCard({
  project,
  slider,
}: {
  project: (typeof projects)[number];
  slider: boolean;
}) {
  return (
    <article
      data-portfolio-card
      className={`group flex min-w-0 flex-col rounded-3xl border border-[#DFD5C5] bg-[#FFFCF6] shadow-[0_0.1875rem_0.5rem_#3223140A] ${
        slider
          ? "w-[82vw] shrink-0 snap-start sm:w-[43vw] lg:w-[calc((100%_-_3rem)/3)]"
          : ""
      }`}
    >
      <div
        className={`relative grid h-[16.25rem] place-items-center overflow-hidden rounded-t-[calc(1.5rem-1px)] bg-radial-[at_50%_15%] px-8 py-6 before:pointer-events-none before:absolute before:inset-3 before:rounded-xl before:border before:border-white/55 sm:h-[17rem] xl:h-[18.5rem] ${project.backdrop}`}
      >
        <div className="relative h-full w-full max-w-[14rem] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-within:scale-[1.04]">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            sizes="(min-width: 1578px) 14.2vw, 224px"
            className="object-contain drop-shadow-[0_0.875rem_0.75rem_rgba(42,32,22,0.3)]"
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col px-5 pt-5 pb-4 lg:px-6">
        <h3 className="clash-display text-[1.375rem] leading-[1.15] font-medium tracking-[-0.015em]">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="mt-1.5 text-sm leading-snug text-[#62574A]">
            {project.subtitle}
          </p>
        )}

        <div className="mt-auto pt-4">
          <Link
            href={project.caseStudyHref ?? calendlyBookingUrl}
            aria-label={`${project.caseStudyHref ? "View case study" : "Ask about similar work"}: ${project.title}`}
            className="flex min-h-10 items-center justify-between gap-3 rounded-sm border-t border-[#E6DCCD] pt-2 text-sm font-bold text-[#62451F] hover:text-[#292620] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#785727]"
          >
            {project.caseStudyHref ? "View case study" : "Ask about similar work"}
            <FiArrowUpRight
              data-button-arrow="up-right"
              aria-hidden="true"
              className="shrink-0 text-lg"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Projects({ slider = false }: { slider?: boolean }) {
  const sectionHeadingId = useId();
  const carouselId = useId();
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
  }, [slider]);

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
    <section
      ref={sectionRef}
      aria-labelledby={sectionHeadingId}
      className="section-spacing urbanist w-full bg-[#F7F2E8] px-5 text-[#292620] sm:px-8 lg:px-[5%]"
    >
      <div className="mx-auto w-full max-w-[88.75rem]">
        <header
          data-portfolio-header
          className="mb-6 flex flex-col gap-3.5 border-b border-[#D8CCBB] pb-6 sm:mb-8 sm:gap-5 sm:pb-7 lg:flex-row lg:items-end lg:justify-between lg:gap-8"
        >
          <div>
            <p className="flex items-center gap-3 text-xs font-bold tracking-[0.15em] text-[#725429] uppercase">
              <span aria-hidden="true" className="h-px w-7 bg-[#A67A3C]" />
              Selected projects
            </p>
            <h2
              id={sectionHeadingId}
              className="clash-display mt-3 text-[clamp(2.5rem,5.6vw,4.875rem)] leading-[0.98] font-medium tracking-[-0.035em]"
            >
              Book cover <span className="text-[#845E2D]">design</span>
            </h2>
          </div>

          <div className="flex items-end justify-between gap-4 sm:gap-6">
            <p className="max-w-[31ch] text-base leading-relaxed text-[#62574A] sm:text-lg">
              I design covers that communicate a book&rsquo;s subject and tone at a glance.
            </p>
            {slider && (
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous projects"
                  aria-controls={carouselId}
                  onClick={() => scrollProjects(-1)}
                  disabled={!canScrollPrevious}
                  className={carouselButtonClassName}
                >
                  <FiArrowLeft data-button-arrow="left" aria-hidden="true" size="1.25rem" />
                </button>
                <button
                  type="button"
                  aria-label="Next projects"
                  aria-controls={carouselId}
                  onClick={() => scrollProjects(1)}
                  disabled={!canScrollNext}
                  className={carouselButtonClassName}
                >
                  <FiArrowRight data-button-arrow="right" aria-hidden="true" size="1.25rem" />
                </button>
              </div>
            )}
          </div>
        </header>

        <div
          id={slider ? carouselId : undefined}
          ref={slider ? carouselRef : undefined}
          role={slider ? "region" : undefined}
          aria-label={slider ? "Project carousel" : undefined}
          tabIndex={slider ? 0 : undefined}
          className={
            slider
              ? "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overscroll-x-contain px-5 pt-1 pb-4 [scrollbar-color:#A68B61_#E9DFCF] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#785727] sm:-mx-8 sm:scroll-px-8 sm:gap-6 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0"
              : "grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
          }
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} slider={slider} />
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#282521] bg-[radial-gradient(ellipse_at_right_top,#4B3A25,transparent_70%)] px-6 py-6 text-[#FFFFF3] sm:mt-10 sm:flex-row sm:items-center sm:px-8">
          <p className="clash-display text-xl leading-tight font-medium sm:text-2xl">
            Have a book in the works?
          </p>
          <a
            href={calendlyBookingUrl}
            data-portfolio-cta
            className="inline-flex min-h-12 shrink-0 items-center gap-3 rounded-full bg-[#D9B061] py-1.5 pr-1.5 pl-4 font-bold text-[#282521] hover:bg-[#E4BA6A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4BA6A]"
          >
            Plan your book cover
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#282521] text-[#E4BA6A]">
              <FiArrowUpRight data-button-arrow="up-right" aria-hidden="true" size="1.125em" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
