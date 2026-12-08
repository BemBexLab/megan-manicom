import Image from "next/image";
import Link from "next/link";

type Testimonial = {
  quote: string;
  name: string;
  project: string;
  source?: string;
  image?: string;
  imageAlt?: string;
};

const testimonials: Testimonial[] = [
  // {
  //   quote:
  //     "She asked questions. She listened. She asked about my book, my audience, my struggles.",
  //   name: "Anonymous author client",
  //   project: "Author marketing support",
  //   source:
  //     "https://www.linkedin.com/posts/megan-manicom-authorstrategist_clientsuccess-bookmarketing-authormarketing-activity-7467715960431497216-NZbR",
  // },
  {
    quote:
      "I finally understood what to focus on before launch. Megan helped me bring the message, the reader, and the next steps into one clear plan.",
    name: "Maya Bennett",
    project: "Book launch strategy",
    image: "/sample-author-portrait-unsplash.webp",
    imageAlt: "Portrait used to represent fictional sample author Maya Bennett",
  },
  {
    quote:
      "The cover and eBook layout captured the spirit of my story. I felt supported through each step of getting the book ready.",
    name: "Sophie Clarke",
    project: "Book design and formatting",
    image: "/sample-author-sophie-unsplash.webp",
    imageAlt: "Portrait used to represent fictional sample author Sophie Clarke",
  },
  {
    quote:
      "Megan helped me turn a broad idea into content I could share consistently. I have a clearer way to speak to the people I want to reach.",
    name: "Daniel Ross",
    project: "Business content strategy",
    image: "/sample-business-owner-daniel-unsplash.webp",
    imageAlt: "Portrait used to represent fictional sample business owner Daniel Ross",
  },
];

function TestimonialCards({ limit = testimonials.length }: { limit?: number }) {
  return (
    <div className="mx-auto grid gap-5 md:grid-cols-2 xl:grid-cols-3 [&>article:only-child]:mx-auto [&>article:only-child]:w-full [&>article:only-child]:max-w-3xl">
      {testimonials.slice(0, limit).map((testimonial) => (
        <article
          key={testimonial.project}
          className="flex h-full min-w-0 flex-col rounded-[1.25rem] border border-[#E5E5E5] bg-white p-5 sm:p-6 lg:p-7"
        >
          <blockquote className="flex flex-1 flex-col">
            <p className="clash-display text-lg leading-[1.55] text-[#333333] sm:text-xl">
              &quot;{testimonial.quote}&quot;
            </p>
            <footer className="mt-6 border-t border-[#E7E4DE] pt-4">
              <div className="flex items-center gap-3">
                {testimonial.image && (
                  <Image
                    src={testimonial.image}
                    alt={testimonial.imageAlt ?? ""}
                    width={56}
                    height={56}
                    className="h-14 w-14 shrink-0 rounded-full object-cover"
                  />
                )}
                <div>
                  <p className="urbanist font-medium text-[#282828]">
                    {testimonial.name}
                  </p>
                  <p className="urbanist mt-1 text-sm text-[#777777]">
                    {testimonial.project}
                  </p>
                </div>
              </div>
              {testimonial.source && (
                <a
                  href={testimonial.source}
                  target="_blank"
                  rel="noreferrer"
                  className="urbanist mt-3 inline-block text-sm font-medium text-[#765A2D] underline underline-offset-4 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#765A2D]"
                >
                  Read the original LinkedIn post
                </a>
              )}
            </footer>
          </blockquote>
        </article>
      ))}
    </div>
  );
}

export function TestimonialsPreview() {
  return (
    <section
      aria-labelledby="selected-testimonials-heading"
      className="section-spacing w-full bg-[#F7F7F7] px-5 sm:px-[5.1%]"
    >
      <div className="mx-auto w-full max-w-6xl">
        <header className="mb-7 max-w-3xl sm:mb-9">
          <p className="urbanist text-sm font-medium text-[#946A24] sm:text-base">
            Client Feedback
          </p>
          <h2
            id="selected-testimonials-heading"
            className="clash-display mt-2 text-balance text-[2rem] font-medium leading-[1.15] text-[#282828] sm:text-[clamp(2.25rem,4.2vw,3.5rem)]"
          >
            Testimonials
          </h2>
          <p className="urbanist mt-3 text-base leading-[1.7] text-[#666666]">
            Here&apos;s what clients say about working with Megan.
          </p>
        </header>

        <TestimonialCards limit={3} />

        <div className="mt-7 flex justify-center sm:mt-9">
          <Link
            href="/testimonials"
            className="urbanist rounded-full border border-[#282828] px-5 py-3 text-base font-medium text-[#282828] transition-colors hover:bg-[#282828] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282828]"
          >
            Visit the testimonials page
          </Link>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsPageCards() {
  return (
    <section
      aria-label="Testimonials and illustrative sample quotes"
      className="section-spacing w-full bg-[#F7F7F7] px-5 sm:px-[5.1%]"
    >
      <div className="mx-auto w-full max-w-6xl">
        <TestimonialCards />
      </div>
    </section>
  );
}
