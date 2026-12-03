import type { Metadata } from "next";
import AboutTheProject from "@/components/AboutTheProject";
import ContactUs from "@/components/ContactUs";
import PageHero from "@/components/PageHero";
import WhatChallanges from "@/components/WhatChallanges";

export const metadata: Metadata = {
  title: "LAFLAPS Book Cover Design",
  description:
    "Explore Megan Manicom's cover design for LAFLAPS: Living a Fruitful Life After Prison System, a selected book project from her publishing portfolio.",
  alternates: {
    canonical: "/work/sub-work",
  },
};

export default function FeaturedBookProjectPage() {
  return (
    <section className="bg-white">
      <PageHero
        heading="A clear cover for a story of resilience."
        text="LAFLAPS is one of the book projects in Megan's design portfolio. Its cover gives the title and subject a clear first impression for readers browsing online or in print."
        buttonLabel="Discuss Book Design"
        buttonHref="/contact"
      />
      <AboutTheProject
        eyebrowText="Featured Book Design"
        heading="LAFLAPS: Living a Fruitful Life After Prison System"
        imageSrc="/Laflaps-2-rmb0yhvsha3ffr00yah7lepmdxtfe1ygji3gwdswe8.png"
        imageAlt="LAFLAPS: Living a Fruitful Life After Prison System book cover"
        description={[
          "LAFLAPS is one of the book titles featured in Megan's design portfolio. The cover brings the title and subject forward, introducing a story about building a fruitful life after incarceration.",
          "A book cover needs to communicate quickly and stay recognizable at the small sizes used in online listings. Megan's book design support can include cover direction, eBook formatting, illustration, and publishing preparation, with the scope agreed around each project.",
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
        description="A book cover introduces the work before a reader opens it. Strong visual decisions help communicate the subject, create a clear hierarchy, and keep the title readable at different sizes."
        challenges={[
          {
            number: "01",
            title: "Make the Subject Clear",
            description:
              "Use the title and visual direction to signal the book's focus to the readers it is intended to reach.",
          },
          {
            number: "02",
            title: "Build a Readable Hierarchy",
            description:
              "Give the title, subtitle, and author name a considered order so the cover is easy to scan.",
          },
          {
            number: "03",
            title: "Keep It Recognizable",
            description:
              "Make the key elements legible and recognizable when the cover appears as a small online thumbnail.",
          },
          {
            number: "04",
            title: "Prepare for Publication",
            description:
              "Plan the artwork around the book's intended format and the requirements of its publishing path.",
          },
        ]}
      />
      <ContactUs
        eyebrow="Have a Book Project?"
        heading="Let's talk about your cover or publishing needs."
        description="Share your book's subject, format, timeline, and the support you need. We can discuss a scope that fits the project."
      />
    </section>
  );
}
