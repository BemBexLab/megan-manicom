import type { Metadata } from "next";
import ContactUs from "@/components/ContactUs";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contact Megan",
  description:
    "Get in touch with Megan Manicom about book marketing, publishing support, design, or content strategy for your business.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <section className="bg-white">
      <PageHero
        heading="Let's talk about your next book or business goal."
        text="Whether you're preparing a first book, planning a launch, or looking for a clearer content direction, tell me where you are and what kind of support would help."
        buttonLabel="Email Megan"
        buttonHref="mailto:info@meganmanicom.com"
      />
      <ContactUs
        eyebrow="Get in Touch"
        heading="Tell me what you're building."
        description="Share what you're working on, who you want to reach, your timeline, and the support you're considering. We'll start by finding the most useful next step."
      />
    </section>
  );
}
