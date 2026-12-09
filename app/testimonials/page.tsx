import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { TestimonialsPageCards } from "@/components/Testimonials";
import VideoTestimonials from "@/components/VideoTestimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read a note an author shared publicly about working with me, and learn how I approach each project.",
  alternates: {
    canonical: "/testimonials",
  },
};

export default function TestimonialsPage() {
  return (
    <section className="bg-white">
      <PageHero
        heading="A note from an author I’ve supported."
        text="Every project starts with a conversation. Here’s publicly shared notes from authors about what they felt like."
        buttonLabel="Email Me About Your Project"
      />
      <VideoTestimonials />
      <TestimonialsPageCards />
    </section>
  );
}
