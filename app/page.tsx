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
import { calendlyBookingUrl } from "@/lib/links";

export const metadata: Metadata = {
  title: "Book Marketing & Publishing for Authors",
  description:
    "I’m Megan Manicom. I help authors prepare, publish, and promote their books, with more than a decade of experience and 120+ eBook publications supported.",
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
        heading="From Your Book to the Right Readers"
        footnote="Your book has a story worth sharing. I can help more readers discover it with a thoughtful visibility strategy."
        footnoteButtonHref={calendlyBookingUrl}
        footnoteButtonLabel="Start a Conversation"
        text="I create a thoughtful strategy to turn your book, your message, and your goals into a consistent marketing presence."
        buttonLabel="Plan My Project"
        buttonHref={calendlyBookingUrl}
        steps={[
          {
            number: "01.",
            title: "Understand Your Book & Vision",
            text: "I’ll get to know your book, ideal readers, goals, and where you are in the publishing journey.",
          },
          {
            number: "02.",
            title: "Build Your Marketing Strategy",
            text: "I’ll shape your book’s positioning and recommend channels and content that fit your audience and goals.",
          },
          {
            number: "03.",
            title: "Create & Prepare Your Content",
            text: "I’ll create on-brand social posts, promotional graphics, and campaign materials to bring your strategy to life.",
          },
          {
            number: "04.",
            title: "Launch, Promote & Grow",
            text: "I’ll manage your content, engage readers, and refine your promotion to help your book reach new audiences.",
          },
        ]}
      />
      <ServicesSection />
      <Books />
      <AboutMe2
        eyebrowText="How I Work"
        heading="I bring the pieces around your book into focus."
        imageSrc="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&h=1350&q=85"
        imageAlt="A person writing in a notebook at a desk"
        text={[
          "Getting a book ready involves many connected decisions: positioning, editing, design, publishing, launch content, and staying visible after release. I help you see how those pieces fit together.",
          "I bring publishing guidance and creative marketing together, then tailor the support to your stage and goals. I also work with coaches, speakers, and growing businesses on books and content that connect with the people they want to reach.",
        ]}
        stats={[]}
        buttonLabel="View My Portfolio"
        buttonHref="/work"
      />
      <WhoIHelp />
      <TestimonialsPreview />
      <ContactUs
        eyebrow="Start a Conversation"
        heading="Tell me what you&apos;re working toward."
        description="Tell me where your book, launch, or business is today and what you hope to make happen. I’ll listen, talk through your priorities with you, and suggest a useful next step."
      />
      <FAQs
        eyebrowText="Frequently Asked Questions"
        heading="Questions before we start?"
        description="Here are a few things authors and business owners often ask me about book marketing, publishing, and working together."
        questions={[
          {
            question: "Who do you work with?",
            answer:
              "I work with first-time and established authors, self-publishers, coaches, speakers, and businesses using books or content to reach an audience.",
          },
          {
            question: "What can you help me with?",
            answer:
              "I can help with book positioning, launch planning, social media and content, Amazon discoverability, publishing guidance, editing, eBook design, cover design, illustration, email marketing, and media outreach.",
          },
          {
            question: "Can you help after my book is published?",
            answer:
              "Yes. I can help you plan ongoing content and visibility so your marketing has direction beyond launch week. We’ll shape the approach around your book, audience, and goals.",
          },
          {
            question: "Do you work with authors outside the United States?",
            answer:
              "Yes. I’ve supported authors in the United States, United Kingdom, Canada, Australia, and other locations.",
          },
          {
            question: "How do I get started?",
            answer:
              "Tell me a little about your book or business, where you are in the process, and what kind of support you need. We’ll use our first conversation to understand the scope and choose a practical next step.",
          },
        ]}
      />
    </section>
  );
}
