import Link from "next/link";
import { calendlyBookingUrl } from "@/lib/links";

const audiences = [
  {
    label: "Authors",
    title: "I help your book reach beyond the page.",
    text: "Together, we clarify its position, prepare a thoughtful launch, and build marketing that keeps introducing it to readers after release.",
  },
  {
    label: "Coaches & Speakers",
    title: "I connect your expertise to your next opportunity.",
    text: "I help shape a book and author platform around the ideas you teach, the people you serve, and the work you want to grow.",
  },
  {
    label: "Growing Businesses",
    title: "I help people understand what your business offers.",
    text: "I bring brand strategy, useful content, and social media into a clearer direction for the audience you want to reach.",
  },
];

export default function WhoIHelp() {
  return (
    <section
      aria-labelledby="who-i-help-heading"
      className="section-spacing w-full bg-[#FBFBFB] px-5 sm:px-[5.1%]"
    >
      <div className="mx-auto w-full">
        <header className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-2">
            <span
              aria-hidden="true"
              className="h-4 w-4 rounded-full border-3 border-[#282828] bg-[#D9B061]"
            />
            <span className="urbanist text-sm text-[#777777] sm:text-base">
              Who I Work With
            </span>
          </div>
          <h2
            id="who-i-help-heading"
            className="clash-display mt-3 text-balance text-[2rem] font-medium leading-[1.15] text-[#282828] sm:text-[clamp(2.25rem,4.2vw,3.5rem)]"
          >
            I support the work you want to put into the world.
          </h2>
          <p className="urbanist mx-auto mt-4 max-w-2xl text-base leading-[1.7] text-[#777777]">
            I shape the plan around your audience, timeline, and what you want
            your book or business to make possible.
          </p>
        </header>

        <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5 lg:mt-10">
          {audiences.map((audience) => (
            <article
              key={audience.label}
              className="flex min-h-full flex-col rounded-[1.25rem] border border-[#E5E5E5] bg-white p-5 sm:p-6 lg:p-7"
            >
              <span className="urbanist text-sm font-medium text-[#A87932]">
                {audience.label}
              </span>
              <h3 className="clash-display mt-4 text-xl font-medium leading-[1.25] text-[#282828] lg:text-2xl">
                {audience.title}
              </h3>
              <p className="urbanist mt-3 text-sm leading-[1.6] text-[#777777] sm:text-base">
                {audience.text}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-7 flex justify-center">
          <Link
            href={calendlyBookingUrl}
            className="urbanist inline-flex items-center gap-2 rounded-full bg-[#D9B061] py-1.5 pl-4 pr-1.5 text-base font-medium text-[#282828] shadow-[0_0.4375rem_0.875rem_rgba(0,0,0,0.16)] transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282828]"
          >
            Tell Me What You’re Working On
          </Link>
        </div>
      </div>
    </section>
  );
}
