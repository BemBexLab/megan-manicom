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
    "Explore Megan Manicom's social media strategy, content creation, campaign management, and scheduling services for authors and growing businesses.",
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
        description="Tell Megan who you want to reach, what you want your social presence to support, and where you need help. We can map a practical next step together."
      />
    </section>
  );
}
