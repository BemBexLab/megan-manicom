import type { Metadata } from "next";
import AboutTheProject from "@/components/AboutTheProject";
import ContactUs from "@/components/ContactUs";
import PageHero from "@/components/PageHero";
import WhatChallanges from "@/components/WhatChallanges";

export const metadata: Metadata = {
  title: "LAFLAPS Book Cover Design",
  description:
    "See my cover design for LAFLAPS: Living a Fruitful Life After Prison System, a selected project from my book portfolio.",
  alternates: {
    canonical: "/work/sub-work",
  },
};

export default function FeaturedBookProjectPage() {
  return (
    <section className="bg-white">
      <PageHero
        heading="I designed a clear cover for a story of resilience."
        text="LAFLAPS is one of the book projects in my design portfolio. I wanted the cover to give the title and subject a clear first impression, online and in print."
        buttonLabel="Email Me About Cover Design"
      />
      <AboutTheProject
        eyebrowText="Featured Book Design"
        heading="LAFLAPS: Living a Fruitful Life After Prison System"
        imageSrc="/Laflaps-2-rmb0yhvsha3ffr00yah7lepmdxtfe1ygji3gwdswe8.png"
        imageAlt="LAFLAPS: Living a Fruitful Life After Prison System book cover"
        description={[
          "I designed this cover for LAFLAPS: Living a Fruitful Life After Prison System, a book about building a fruitful life after incarceration. I brought the title and subject forward so readers could quickly understand what the book is about.",
          "A cover needs to communicate quickly and stay recognizable as a small online thumbnail. I can help with cover direction, eBook formatting, illustration, and publishing preparation, with the scope shaped around your book.",
        ]}
        details={[
          { label: "Book", value: "LAFLAPS" },
          { label: "Project Focus", value: "Book Cover Design" },
          { label: "Portfolio", value: "Selected Book Work" },
        ]}
      />
      <WhatChallanges
        eyebrowText="Design Priorities"
        heading="Clear at a glance. True to the story."
        description="I treat a book cover as a reader’s first introduction to the story. I focus on communicating the subject, creating a clear hierarchy, and keeping the title readable at different sizes."
        challenges={[
          {
            number: "01",
            title: "Make the Subject Clear",
            description:
              "I use the title and visual direction to signal the book’s focus to the readers it’s meant to reach.",
          },
          {
            number: "02",
            title: "Build a Readable Hierarchy",
            description:
              "I give the title, subtitle, and author name a clear order so readers can scan the cover easily.",
          },
          {
            number: "03",
            title: "Keep It Recognizable",
            description:
              "I keep the key elements legible and recognizable when the cover appears as a small online thumbnail.",
          },
          {
            number: "04",
            title: "Prepare for Publication",
            description:
              "I plan the artwork around your book’s format and publishing requirements.",
          },
        ]}
      />
      <ContactUs
        eyebrow="Have a Book Project?"
        heading="Let’s talk about your cover or publishing needs."
        description="Tell me about your book’s subject, format, timeline, and the support you need. I’ll help you work out a scope that fits."
      />
    </section>
  );
}
