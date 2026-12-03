import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { bookCovers } from "@/components/Books";

export const metadata: Metadata = {
  title: "Books Megan Has Worked On",
  description:
    "Explore selected books Megan Manicom has worked on and promoted, spanning memoir, faith, family, gardening, and children's stories.",
  alternates: {
    canonical: "/books",
  },
};

export default function BooksPage() {
  return (
    <section className="bg-white">
      <PageHero
        heading="Books Megan Has Worked On and Promoted"
        text="Explore selected titles across memoir, faith, family, gardening, and children&apos;s stories. Each book brings a distinct voice and subject to its readers."
        buttonLabel="Discuss Your Book"
        buttonHref="/contact"
      />

      <section
        aria-label="Selected book projects"
        className="section-spacing w-full bg-[#FBFBFB] px-4 sm:px-6 lg:px-[5%]"
      >
        <div className="mx-auto w-full max-w-7xl">
          <ul className="grid list-none grid-cols-2 gap-x-3 gap-y-7 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-9">
            {bookCovers.map((book) => (
              <li key={book.id} className="min-w-0">
                <article className="group h-full">
                  <div className="relative aspect-[2/3] overflow-hidden rounded-[0.375rem] bg-[#F2F0EB] shadow-[0_0.25rem_0.75rem_rgba(40,40,40,0.08)]">
                    <Image
                      src={book.src}
                      alt={book.alt}
                      fill
                      sizes="(min-width: 1024px) 23vw, (min-width: 768px) 32vw, 50vw"
                      className="object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-[0.3125rem] bg-linear-to-r from-black/10 to-transparent"
                    />
                  </div>
                  <h2 className="urbanist mt-3 text-center text-sm font-medium leading-snug text-[#333333] sm:mt-4 sm:text-base">
                    {book.title}
                  </h2>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </section>
  );
}
