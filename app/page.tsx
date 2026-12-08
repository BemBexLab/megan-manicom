import type { Metadata } from "next";
import AboutSection from "@/components/AboutMe";
import AboutMe2 from "@/components/AboutMe2";
import ContactUs from "@/components/ContactUs";
import FAQs from "@/components/FAQs";
import HeroSection from "@/components/Hero";
import Books from "@/components/Books";
import MyCreativeProcess from "@/components/MyCreativeProcess";
import ServicesSection from "@/components/MyServices";
import Projects from "@/components/Projects";
import { TestimonialsPreview } from "@/components/Testimonials";
import WhoIHelp from "@/components/WhoIHelp";

export const metadata: Metadata = {
  title: "Book Marketing & Publishing for Authors",
  description:
    "Megan Manicom brings more than a decade of experience helping authors and has supported 120+ eBook publications through marketing, design, and publishing services.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <section className="bg-[#FFFFF3]">
      <HeroSection />
      <AboutSection />
      <Projects slider />
      <MyCreativeProcess
        eyebrowText="My Process"
        heading="From Book Idea to Reader-Ready Work"
        text="Clear milestones connect the creative, publishing, and marketing decisions, so each one supports the same audience and goal."
        buttonLabel="Start a Conversation"
        buttonHref="/contact"
        steps={[
          {
            title: "Understand the Book and Goal",
            text: "Clarify the reader, message, publishing stage, timeline, and what you want the book to do.",
          },
          {
            title: "Set the Direction",
            text: "Choose the right positioning, publishing support, and channels for your book or business.",
          },
          {
            title: "Create and Prepare",
            text: "Develop the agreed design, content, and launch materials with your voice and audience in focus.",
          },
          {
            title: "Launch and Keep Building",
            text: "Coordinate release activity and plan the next steps for ongoing visibility after launch.",
          },
        ]}
      />
      <ServicesSection />
      <Books />
      <AboutMe2
        eyebrowText="How I Work"
        heading="A clear plan for the work around your book."
        imageSrc="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&h=1350&q=85"
        imageAlt="A person writing in a notebook at a desk"
        text={[
          "Getting a book ready involves many connected decisions: positioning, editing, design, publishing, launch content, and the work of staying visible afterward.",
          "Megan brings publishing guidance and creative marketing together, helping authors choose the support that fits their stage and goals. Coaches, speakers, and growing businesses can also build a book or content strategy around the people they want to reach.",
        ]}
        stats={[]}
        buttonLabel="Explore the Work"
        buttonHref="/work"
      />
      <WhoIHelp />
      <TestimonialsPreview />
      <ContactUs
        eyebrow="Start a Conversation"
        heading="Tell me what you&apos;re working toward."
        description="Share where your book, launch, or business is today and what you want to make happen. We can talk through the priorities and identify a useful next step."
      />
      <FAQs
        eyebrowText="Frequently Asked Questions"
        heading="Questions before we start?"
        description="A few helpful details about book marketing, publishing support, and working together."
        questions={[
          {
            question: "Who do you work with?",
            answer:
              "Megan works with first-time and established authors, self-publishers, coaches, speakers, and businesses using books or content to reach an audience.",
          },
          {
            question: "What can you help me with?",
            answer:
              "Support can include book positioning, launch planning, social media and content, Amazon discoverability, publishing guidance, editing, eBook design, cover design, illustration, email marketing, and media outreach.",
          },
          {
            question: "Can you help after my book is published?",
            answer:
              "Yes. Megan can help plan ongoing content and visibility so your marketing has a direction beyond launch week. The right approach depends on your book, audience, and goals.",
          },
          {
            question: "Do you work with authors outside the United States?",
            answer:
              "Yes. Megan has supported authors in the United States, United Kingdom, Canada, Australia, and other locations.",
          },
          {
            question: "How do I get started?",
            answer:
              "Share a little about your book or business, where you are in the process, and what kind of support you need. The first conversation is a chance to understand the scope and decide on a practical next step.",
          },
        ]}
      />
    </section>
  );
}
