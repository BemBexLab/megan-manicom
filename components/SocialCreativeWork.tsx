import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";

type CreativeSample = {
  title: string;
  author: string;
  image: string;
};

const creativeSamples: CreativeSample[] = [
  {
    title: "Restoration of Judah, From Distractions to Dominion",
    author: "Dr. Ibrahim Dakubu",
    image: "https://cdnec.sanmin.com.tw/product_images/890/890549203.jpg",
  },
  {
    title: "The Quiet ReWrite: How Startups, AI and Cloud Are Rewriting Healthcare",
    author: "Srinivas Jonnalagedda",
    image: "https://cdnec.sanmin.com.tw/product_images/899/899697174.jpg",
  },
  {
    title:
      "Finding Purpose and Passion in Small Business: Inspiring Stories of Authentic American Heroes",
    author: "Stephen Sullivan",
    image: "https://cdnec.sanmin.com.tw/product_images/899/899804641.jpg",
  },
  {
    title: "The Spiral Protocol",
    author: "Ronnie Sacco",
    image: "https://cdnec.sanmin.com.tw/product_images/176/176467102.jpg",
  },
];

export default function SocialCreativeWork() {
  return (
    <section
      id="creative-work"
      aria-labelledby="social-creative-heading"
      className="section-spacing w-full bg-[#FBFAF7] px-5 sm:px-[5.1%]"
    >
      <div className="mx-auto w-full max-w-7xl">
        <header className="mb-9 max-w-3xl sm:mb-12">
          <p className="urbanist text-sm font-medium text-[#946A24] sm:text-base">
            Creative work & advertisements
          </p>
          <h2
            id="social-creative-heading"
            className="clash-display mt-2 text-balance text-[2rem] font-medium leading-[1.15] text-[#282828] sm:text-[clamp(2.25rem,4.2vw,3.5rem)]"
          >
            Stories made memorable at first glance.
          </h2>
          <p className="urbanist mt-3 max-w-2xl text-base leading-[1.7] text-[#666666]">
            A selection of covers and author projects from my creative work.
          </p>
        </header>

        <div className="grid items-start gap-x-6 gap-y-10 sm:grid-cols-2 lg:gap-x-7 xl:grid-cols-4">
          {creativeSamples.map((sample, index) => (
            <article
              key={sample.title}
              className="group flex min-w-0 flex-col"
            >
              <div className="relative isolate aspect-[4/5] overflow-hidden bg-[#EEEAE2]">
                <Image
                  src={sample.image}
                  alt={`${sample.title} book cover`}
                  fill
                  sizes="(min-width: 1280px) 22vw, (min-width: 640px) 46vw, 92vw"
                  className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col border-t border-[#DED7CA] pt-4">
                <p className="urbanist flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#946A24]">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-6 bg-[#D9B061]" />
                  <span>Featured work</span>
                </p>
                <h3 className="clash-display mt-3 text-[1.3rem] font-medium leading-[1.2] text-[#282828] sm:text-[1.4rem]">
                  {sample.title}
                </h3>
                <p className="urbanist mt-3 text-sm text-[#6E6E6E]">
                  {sample.author}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div
          className="mt-10 flex flex-col gap-4 border-y border-[#DED7CA] py-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="urbanist max-w-3xl text-sm leading-[1.7] text-[#666666]">
            I shape each campaign around its audience, message, and goal, then
            choose creative that supports the intended action.
          </p>
          <a
            href="#campaign-strategy"
            className="urbanist group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#282828] underline decoration-[#D9B061] decoration-2 underline-offset-4 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282828]"
          >
            See How I Plan Campaigns
            <FiArrowUpRight
              aria-hidden="true"
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
