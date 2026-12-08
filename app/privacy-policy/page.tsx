import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how my project enquiry form handles the information you choose to share and what happens when you email me.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white">
      <PageHero
        heading="Privacy Policy"
        text="My project enquiry form prepares an email for you to review and send from your own email app. Here’s what the form includes and what happens when you choose to send it."
        buttonLabel="Email Me a Question"
      />
      <section
        aria-labelledby="privacy-details-heading"
        className="section-spacing w-full bg-[#F7F7F7] px-5 sm:px-[5.1%]"
      >
        <div className="mx-auto w-full max-w-6xl">
          <h2
            id="privacy-details-heading"
            className="clash-display max-w-3xl text-[2rem] font-medium leading-[1.15] text-[#282828] sm:text-[clamp(2.25rem,4.2vw,3.5rem)]"
          >
            How my enquiry form works
          </h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:mt-9">
            <article className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
              <h3 className="clash-display text-xl font-medium text-[#282828]">
                Information in your message
              </h3>
              <p className="urbanist mt-3 text-base leading-[1.7] text-[#666666]">
                My form includes your name, email address, selected service,
                and message. Your phone number is optional. The form prepares
                these details in an email; it does not upload them to or store
                them in a database on this website. You can review, edit, or
                close the message before sending it.
              </p>
            </article>
            <article className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
              <h3 className="clash-display text-xl font-medium text-[#282828]">
                Sending your enquiry
              </h3>
              <p className="urbanist mt-3 text-base leading-[1.7] text-[#666666]">
                Submitting opens your device&apos;s configured email app. Your
                details are sent only if you choose to send the email. If you
                do, the message goes to mmanicom85@outlook.com and
                meganmanicom844@gmail.com, and is handled through the email
                services involved in sending and receiving it.
              </p>
            </article>
            <article className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6 md:col-span-2">
              <h3 className="clash-display text-xl font-medium text-[#282828]">
                Questions about an enquiry
              </h3>
              <p className="urbanist mt-3 text-base leading-[1.7] text-[#666666]">
                If you have a question about information you’ve sent me by
                email, you can write to mmanicom85@outlook.com or
                meganmanicom844@gmail.com.
              </p>
            </article>
          </div>
        </div>
      </section>
    </section>
  );
}
