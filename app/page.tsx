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
        footnote="Let's Build Your Book's Visibility. Your book has a story worth sharing. Let's create a strategy to help more readers discover it."
        footnoteButtonHref={calendlyBookingUrl}
        footnoteButtonLabel="Start a Conversation"
        text="A thoughtful, strategic process that turns your book, your message, and your goals into a consistent marketing presence."
        buttonLabel="Plan My Project"
        buttonHref={calendlyBookingUrl}
        steps={[
          {
            number: "01.",
            title: "Understand Your Book & Vision",
            text: "Every successful campaign starts with understanding your story, your audience, and what you want to achieve.",
            listHeading: "We explore:",
            items: [
              "Your book and its message",
              "Your ideal readers",
              "Your marketing goals",
              "Your current publishing or launch stage",
            ],
          },
          {
            number: "02.",
            title: "Build Your Marketing Strategy",
            text: "Develop a clear direction for positioning your book and reaching the right audience through suitable marketing channels.",
            listHeading: "We establish:",
            items: [
              "Author positioning",
              "Platform selection",
              "Content direction",
              "Advertising opportunities",
            ],
          },
          {
            number: "03.",
            title: "Create & Prepare Your Content",
            text: "Turn the strategy into meaningful marketing materials that communicate your book's value and reflect your author identity.",
            listHeading: "This includes:",
            items: [
              "Social media content",
              "Book promotional graphics",
              "Captions and content calendars",
              "Campaign creatives and ad assets",
            ],
          },
          {
            number: "04.",
            title: "Launch, Promote & Grow",
            text: "Put your marketing plan into action and build consistent visibility through ongoing content, audience engagement, and advertising.",
            listHeading: "The focus is on:",
            items: [
              "Content publishing",
              "Meta advertising campaigns",
              "Audience engagement",
              "Performance monitoring and refinement",
            ],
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
