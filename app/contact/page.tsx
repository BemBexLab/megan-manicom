import type { Metadata } from "next";
import ContactUs from "@/components/ContactUs";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contact Me",
  description:
    "Tell me about your book, publishing plans, design needs, or business content goals. I’ll help you find a useful place to start.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <section className="bg-white">
      <PageHero
        heading="Let’s talk about your next book or business goal."
        text="Whether you’re preparing your first book, planning a launch, or looking for a clearer content direction, tell me where you are and what kind of support would help."
        buttonLabel="Email Me"
      />
      <ContactUs
        eyebrow="Get in Touch"
        heading="Tell me what you’re building."
        description="Share what you’re working on, who you want to reach, your timeline, and the support you’re considering. I’ll help you find the most useful next step."
      />
    </section>
  );
}
