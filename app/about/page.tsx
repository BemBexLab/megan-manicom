import type { Metadata } from "next";
import AboutMe2 from "@/components/AboutMe2";
import ContactUs from "@/components/ContactUs";
import FAQs from "@/components/FAQs";
import MyCreativeProcess from "@/components/MyCreativeProcess";
import MyCreativeValues from "@/components/MyCreativeValues";
import MyExpertise from "@/components/MyExpertise";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About Megan",
  description:
    "Meet Megan Manicom, an author marketing and publishing specialist with more than 10 years helping authors and a record of supporting 120+ eBook publications.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <section className="bg-white">
      <PageHero
        heading="Publishing know-how. Thoughtful strategy. Creative follow-through."
        text="I bring publishing guidance, creative direction, and audience-focused marketing together to help authors connect their work with readers. I also support coaches, speakers, and businesses using books and content to grow their visibility."
        buttonLabel="Explore the Work"
        buttonHref="/work"
      />
      <AboutMe2
        eyebrowText="About Megan"
        heading="A book is more than a manuscript. It can open a path to your next goal."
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
        buttonLabel="See Selected Work"
        buttonHref="/work"
      />
      <MyExpertise />
      <MyCreativeProcess
        eyebrowText="My Approach"
        heading="A clear process, shaped around your project."
        text="Every collaboration starts by understanding the work, the audience, and the outcome you want. Then we agree on a practical scope and move through it together."
        buttonLabel="Talk About Your Project"
        buttonHref="/contact"
        steps={[
          {
            number: "01",
            title: "Listen and Understand",
            text: "Talk through your book or business, who it is for, and what you need help with right now.",
          },
          {
            number: "02",
            title: "Set the Direction",
            text: "Clarify the message, priorities, timeline, and services that make sense for your goals.",
          },
          {
            number: "03",
            title: "Create the Work",
            text: "Develop the agreed design, publishing materials, and marketing content with care and consistency.",
          },
          {
            number: "04",
            title: "Prepare the Next Step",
            text: "Bring the work to launch or delivery, then identify what will support continued visibility.",
          },
        ]}
      />
      <MyCreativeValues />
      <FAQs
        eyebrowText="Frequently Asked Questions"
        heading="A little more about working together."
        description="Learn about Megan's background, the kinds of projects she supports, and how a collaboration can take shape."
        questions={[
          {
            question: "What is Megan's background?",
            answer:
              "Megan has more than 10 years of experience helping authors get seen and has supported the publication of more than 120 eBooks. Her work brings together publishing support, design, and marketing.",
          },
          {
            question: "Do you work with first-time authors?",
            answer:
              "Yes. Megan can help first-time authors understand the steps around positioning, publishing, design, and launch, as well as work with authors who already have books in the market.",
          },
          {
            question: "Can I hire you for one service?",
            answer:
              "Yes. Some projects focus on one need, such as a cover or launch plan. Others connect several stages of publishing and marketing. The scope is shaped around your priorities.",
          },
          {
            question: "Where are your clients based?",
            answer:
              "Megan has worked with authors in the United States, United Kingdom, Canada, Australia, and other locations.",
          },
          {
            question: "Can you help a business use a book or content to reach customers?",
            answer:
              "Yes. Coaches, speakers, and businesses can get support with positioning, author platforms, content, and social media built around their expertise and audience.",
          },
        ]}
      />
      <ContactUs
        eyebrow="Work With Megan"
        heading="Let&apos;s talk about what you want to build."
        description="Tell me about your book, audience, timing, and the kind of support you have in mind. We can start with the clearest next step for your project."
      />
    </section>
  );
}
