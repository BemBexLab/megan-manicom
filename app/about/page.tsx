import type { Metadata } from "next";
import AboutMe2 from "@/components/AboutMe2";
import ContactUs from "@/components/ContactUs";
import FAQs from "@/components/FAQs";
import MyCreativeProcess from "@/components/MyCreativeProcess";
import MyCreativeValues from "@/components/MyCreativeValues";
import MyExpertise from "@/components/MyExpertise";
import PageHero from "@/components/PageHero";
import { calendlyBookingUrl } from "@/lib/links";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "I’m Megan Manicom, an author marketing and publishing specialist. I’ve spent more than 10 years helping authors and supported 120+ eBook publications.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <section className="bg-white">
      <PageHero
        heading="I bring publishing know-how, thoughtful strategy, and creative follow-through."
        text="I help authors connect their books with readers through practical publishing guidance, creative direction, and audience-focused marketing. I also work with coaches, speakers, and businesses using books and content to grow their visibility."
        buttonLabel="Email Me About a Project"
      />
      <AboutMe2
        eyebrowText="A Little About Me"
        heading="I see a book as the start of a bigger conversation."
        imageSrc="/3d10acc26a868a5485f246941722d40e2d5993dc.webp"
        imageAlt="Megan Manicom"
        text={[
          "I'm Megan Manicom, an author marketing and publishing specialist. For more than a decade, I've helped authors make important decisions around positioning, production, and promotion.",
          "I've supported the publication of more than 120 eBooks and worked with authors across the United States, United Kingdom, Canada, Australia, and beyond. My work brings practical publishing experience together with design and audience-focused marketing.",
          "I also help coaches, speakers, and businesses use books and content to build a clearer presence. Whether you need a launch plan, design support, or a longer-term visibility strategy, the work starts with your goals and the people you want to reach.",
        ]}
        stats={[
          { value: 10, suffix: "+", label: "Years Supporting Authors" },
          { value: 120, suffix: "+", label: "eBooks Supported" },
          { value: 4, suffix: "+", label: "Countries Served" },
        ]}
        buttonLabel="See My Book Projects"
        buttonHref="/work"
      />
      <MyExpertise />
      <MyCreativeProcess
        eyebrowText="My Approach"
        heading="I shape each process around the project in front of me."
        text="I begin by understanding your work, audience, and desired outcome. Then we agree on a practical scope and move through it together."
        buttonLabel="Tell Me About Your Project"
        buttonHref={calendlyBookingUrl}
        steps={[
          {
            number: "01",
            title: "I Listen First",
            text: "We talk through your book or business, who it’s for, and what would help you most right now.",
          },
          {
            number: "02",
            title: "We Choose the Priorities",
            text: "Together, we clarify your message, timeline, and the services that fit your goals.",
          },
          {
            number: "03",
            title: "I Bring the Plan to Life",
            text: "I create the agreed design, publishing materials, and marketing content with care and consistency.",
          },
          {
            number: "04",
            title: "We Look Beyond Delivery",
            text: "Once the work is ready, we identify what will help you launch or keep building visibility.",
          },
        ]}
      />
      <MyCreativeValues />
      <FAQs
        eyebrowText="Frequently Asked Questions"
        heading="A little more about working together."
        description="A few more details about my background, the projects I support, and how we can work together."
        questions={[
          {
            question: "What’s your background?",
            answer:
              "I’ve spent more than 10 years helping authors get seen and have supported the publication of more than 120 eBooks. My work brings publishing support, design, and marketing together.",
          },
          {
            question: "Do you work with first-time authors?",
            answer:
              "Yes. I can guide you through positioning, publishing, design, and launch. I also work with authors who already have books in the market.",
          },
          {
            question: "Can I hire you for one service?",
            answer:
              "Yes. You can bring me in for one need, such as a cover or launch plan, or for support across several stages of publishing and marketing. We’ll shape the scope around your priorities.",
          },
          {
            question: "Where are your clients based?",
            answer:
              "I’ve worked with authors in the United States, United Kingdom, Canada, Australia, and other locations.",
          },
          {
            question: "Can you help a business use a book or content to reach customers?",
            answer:
              "Yes. I help coaches, speakers, and businesses shape positioning, author platforms, content, and social media around their expertise and audience.",
          },
        ]}
      />
      <ContactUs
        eyebrow="Work With Me"
        heading="Let&apos;s talk about what you want to build."
        description="Tell me about your book, audience, timing, and the support you have in mind. I’ll help you find a clear, practical starting point."
      />
    </section>
  );
}
