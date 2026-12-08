import type { Metadata } from "next";
import ContactUs from "@/components/ContactUs";
import FAQs from "@/components/FAQs";
import MyCreativeProcess from "@/components/MyCreativeProcess";
import PageHero from "@/components/PageHero";
import Projects from "@/components/Projects";
import { calendlyBookingUrl } from "@/lib/links";

export const metadata: Metadata = {
  title: "Book Design & Author Marketing Portfolio",
  description:
    "Browse selected book covers and publishing projects I’ve worked on, from memoir and faith to family and children’s books.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkPage() {
  return (
    <section className="bg-white">
      <PageHero
        heading="I shape each book design around its story."
        text="Here are selected covers and book projects I’ve worked on, including memoir, faith, family, and children’s stories."
        buttonLabel="Email Me About Your Book"
      />
      <Projects />
      <MyCreativeProcess
        eyebrowText="How I Work"
        heading="A thoughtful path from brief to delivery."
        text="I keep the publishing, creative, and marketing pieces moving in the same direction, with clear decisions and regular communication along the way."
        buttonLabel="Plan a Project With Me"
        buttonHref={calendlyBookingUrl}
        steps={[
          {
            title: "I Get to Know the Brief",
            text: "We clarify your book or business, audience, timeline, and what you want the work to achieve.",
          },
          {
            title: "We Agree on the Scope",
            text: "I outline the services, message, and milestones that fit your project and priorities.",
          },
          {
            title: "I Create and Refine",
            text: "I develop the design, publishing materials, or content and refine it against our agreed direction.",
          },
          {
            title: "We Prepare for Release",
            text: "I deliver the finished work and help you identify next steps for launch and ongoing visibility.",
          },
        ]}
      />
      <FAQs
        eyebrowText="Portfolio FAQs"
        heading="Looking for a particular kind of work?"
        description="A few answers about my portfolio and how I can support your book or business."
        questions={[
          {
            question: "What kinds of projects do you support?",
            answer:
              "I support book positioning, editing and proofreading, eBook formatting, cover design, publishing preparation, launch planning, and ongoing marketing.",
          },
          {
            question: "Can you help with only one part of my book?",
            answer:
              "Yes. I can focus on one need, such as a cover or launch plan, or combine services when a connected approach would help.",
          },
          {
            question: "Do you also help with book marketing?",
            answer:
              "Yes. I support book positioning, launch planning, social media, Amazon discoverability, email, and media outreach.",
          },
          {
            question: "Do you work with businesses as well as authors?",
            answer:
              "Yes. I help coaches, speakers, and growing businesses with content strategy, social media, and books that support their wider goals.",
          },
          {
            question: "How do I ask about a similar project?",
            answer:
              "Send me a short description of your book or business, your timeline, and the support you’re looking for. I’ll help you clarify a practical scope.",
          },
        ]}
      />
      <ContactUs
        eyebrow="Have a Project in Mind?"
        heading="Let&apos;s find the right starting point."
        description="Tell me what you’re creating, who it’s for, and where you need support. I’ll help you find a scope that fits the work."
      />
    </section>
  );
}
