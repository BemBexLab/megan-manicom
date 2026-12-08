import type { Metadata } from "next";
import CampaignStrategy from "@/components/CampaignStrategy";
import ContactUs from "@/components/ContactUs";
import ContentCalendarShowcase from "@/components/ContentCalendarShowcase";
import SocialCreativeWork from "@/components/SocialCreativeWork";
import SocialMediaHero from "@/components/SocialMediaHero";
import SocialMediaServices from "@/components/SocialMediaServices";

export const metadata: Metadata = {
  title: "Social Media Marketing for Authors & Businesses",
  description:
    "I help authors and growing businesses plan social content, create campaign assets, and manage a consistent presence around their goals.",
  alternates: {
    canonical: "/social-media-marketing",
  },
};

export default function SocialMediaMarketingPage() {
  return (
    <section className="bg-[#FFFFF3]">
      <SocialMediaHero />
      <SocialCreativeWork />
      <CampaignStrategy />
      <ContentCalendarShowcase />
      <SocialMediaServices />
      <ContactUs
        eyebrow="Social Media Marketing"
        heading="Let’s shape a social plan around your goals."
        description="Tell me who you want to reach, what you want social media to support, and where you need help. I’ll help you map a practical next step."
      />
    </section>
  );
}
