import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "My website introduces my services and selected book projects. Read what to expect when you use the site or discuss a project with me.",
};

export default function TermsOfServicePage() {
  return (
    <section className="bg-white">
      <PageHero
        heading="Terms of Service"
        text="I use this website to introduce my services and share selected book projects. Here’s what to expect when you use the site or discuss a project with me."
        buttonLabel="Email Me About a Project"
      />
      <section
        aria-labelledby="terms-details-heading"
        className="section-spacing w-full bg-[#F7F7F7] px-5 sm:px-[5.1%]"
      >
        <div className="mx-auto w-full max-w-6xl">
          <h2
            id="terms-details-heading"
            className="clash-display max-w-3xl text-[2rem] font-medium leading-[1.15] text-[#282828] sm:text-[clamp(2.25rem,4.2vw,3.5rem)]"
          >
            Using my website and discussing a project
          </h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:mt-9">
            <article className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
              <h3 className="clash-display text-xl font-medium text-[#282828]">
                Website information
              </h3>
              <p className="urbanist mt-3 text-base leading-[1.7] text-[#666666]">
                I share service descriptions and portfolio examples to help
                you understand my work. They are general information. Contact
                me to discuss current services and whether they fit your
                project.
              </p>
            </article>
            <article className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
              <h3 className="clash-display text-xl font-medium text-[#282828]">
                Project arrangements
              </h3>
              <p className="urbanist mt-3 text-base leading-[1.7] text-[#666666]">
                Scope, deliverables, timing, and fees depend on your project.
                We’ll discuss and agree on those details directly before work
                begins.
              </p>
            </article>
            <article className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
              <h3 className="clash-display text-xl font-medium text-[#282828]">
                Examples and outcomes
              </h3>
              <p className="urbanist mt-3 text-base leading-[1.7] text-[#666666]">
                My selected projects show examples of book work; they do not
                promise a particular publishing, sales, or marketing result.
                Outcomes can depend on the book, its audience, timing, and
                factors outside the design or marketing work.
              </p>
            </article>
            <article className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
              <h3 className="clash-display text-xl font-medium text-[#282828]">
                Site content
              </h3>
              <p className="urbanist mt-3 text-base leading-[1.7] text-[#666666]">
                Please do not copy or reuse text or images from this website
                without permission from the relevant rights holder. For
                questions about these terms, email me at
                mmanicom85@outlook.com or meganmanicom844@gmail.com.
              </p>
            </article>
          </div>
        </div>
      </section>
    </section>
  );
}
