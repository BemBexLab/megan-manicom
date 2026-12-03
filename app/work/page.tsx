import type { Metadata } from "next";
import ContactUs from "@/components/ContactUs";
import FAQs from "@/components/FAQs";
import MyCreativeProcess from "@/components/MyCreativeProcess";
import PageHero from "@/components/PageHero";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "Book Design & Author Marketing Portfolio",
  description:
    "Browse selected book covers and publishing projects from Megan Manicom's portfolio, featuring memoir, faith, family, and children's books.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkPage() {
  return (
    <section className="bg-white">
      <PageHero
        heading="Book design shaped around each story."
        text="Explore selected covers and book projects from Megan's publishing portfolio, with titles spanning memoir, faith, family, and children's stories."
        buttonLabel="Discuss Your Book"
        buttonHref="/contact"
      />
      <Projects />
      <MyCreativeProcess
        eyebrowText="How Projects Take Shape"
        heading="A thoughtful path from brief to delivery."
        text="A clear process keeps the publishing, creative, and marketing pieces moving in the same direction."
        buttonLabel="Start a Conversation"
        buttonHref="/contact"
        steps={[
          {
            title: "Understand the Brief",
            text: "Define the book or business, audience, timeline, and what the work should help you do.",
          },
          {
            title: "Agree on the Scope",
            text: "Select the services, message, and milestones that fit the project and your priorities.",
          },
          {
            title: "Create and Refine",
            text: "Develop the design, publishing materials, or content and refine it against the agreed direction.",
          },
          {
            title: "Prepare for Release",
            text: "Deliver the finished work and outline useful next steps for launch and ongoing visibility.",
          },
        ]}
      />
      <FAQs
        eyebrowText="Portfolio FAQs"
        heading="Looking for a particular kind of work?"
        description="Here are a few details about the projects shown and how Megan's services can fit your needs."
        questions={[
          {
            question: "What kinds of projects can Megan support?",
            answer:
              "Megan supports book positioning, editing and proofreading, eBook formatting, cover design, publishing preparation, launch planning, and ongoing marketing.",
          },
          {
            question: "Can you help with only one part of my book?",
            answer:
              "Yes. Projects can focus on a single need, such as a cover or launch plan, or combine services when a more connected approach is useful.",
          },
          {
            question: "Do you also help with book marketing?",
            answer:
              "Yes. Megan supports book positioning, launch planning, social media, Amazon discoverability, email, and media outreach.",
          },
          {
            question: "Do you work with businesses as well as authors?",
            answer:
              "Yes. Coaches, speakers, and growing businesses can get help with content strategy, social media, and using a book to support their wider goals.",
          },
          {
            question: "How do I discuss a similar project?",
            answer:
              "Get in touch with a short description of your book or business, your timeline, and the support you are looking for. Megan can help clarify a practical scope.",
          },
        ]}
      />
      <ContactUs
        eyebrow="Have a Project in Mind?"
        heading="Let's find the right starting point."
        description="Tell me what you are creating, who it is for, and where you need support. We can talk through a scope that fits the work."
      />
    </section>
  );
}
