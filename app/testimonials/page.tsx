import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { TestimonialsPageCards } from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read one publicly shared client testimonial for Megan Manicom's services.",
  alternates: {
    canonical: "/testimonials",
  },
};

export default function TestimonialsPage() {
  return (
    <section className="bg-white">
      <PageHero
        heading="Testimonials"
        text="Includes one publicly shared client testimonial."
        buttonLabel="Work With Megan"
        buttonHref="/contact"
      />
      <TestimonialsPageCards />
    </section>
  );
}
