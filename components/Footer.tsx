import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiLinkedin } from "react-icons/fi";
import brandLogo from "../public/WhatsApp Image 2026-12-11 at 11.44.04 PM.jpeg";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Books", href: "/books" },
  { label: "Social Media Marketing", href: "/social-media-marketing" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact Us", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
];

const textLinkClassName =
  "rounded-sm text-[#D2CEC5] transition-colors hover:text-[#E4BA6A] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4BA6A]";

export default function Footer() {
  return (
    <footer className="urbanist w-full bg-[#242321] text-[#FFFFF3]">
      <div className="bg-[radial-gradient(ellipse_at_top_right,#4B3B26,transparent_65%)]">
        <div className="mx-auto flex w-[90%] max-w-[88.75rem] flex-col items-start gap-6 border-b border-[#FFFFF3]/15 py-10 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:py-12 lg:py-16">
          <h2 className="clash-display max-w-[19ch] text-balance text-[clamp(2rem,5vw,4.25rem)] leading-[1.06] font-medium tracking-[-0.025em]">
            Let&rsquo;s talk about{" "}
            <span className="text-[#E4BA6A]">your next project.</span>
          </h2>

          <Link
            href="/contact"
            className="inline-flex min-h-12 shrink-0 items-center gap-4 rounded-full bg-[#D9B061] py-1.5 pr-1.5 pl-5 font-bold text-[#242321] hover:bg-[#E4BA6A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4BA6A]"
          >
            Get in touch
            <span className="grid size-9 place-items-center rounded-full bg-[#242321] text-[#E4BA6A]">
              <FiArrowUpRight
                data-button-arrow="up-right"
                aria-hidden="true"
                size="1.125em"
              />
            </span>
          </Link>
        </div>
      </div>

      <div className="mx-auto w-[90%] max-w-[88.75rem]">
        <div className="grid gap-6 py-8 md:grid-cols-[1fr_1.5fr_auto] lg:gap-12 lg:py-12">
          <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-3">
            <Link
              href="/"
              aria-label="Megan Manicom home"
              className="inline-block shrink-0 rounded-2xl bg-[#FFFFF3] px-3 py-2.5 transition-colors hover:bg-[#F4E8CE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4BA6A] md:px-4 md:py-3"
            >
              <Image
                src={brandLogo}
                alt=""
                className="h-auto w-30 md:w-38"
              />
            </Link>
            <p className="max-w-[28ch] text-sm leading-relaxed text-[#D2CEC5]">
              Publishing, book marketing, and content strategy.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="clash-display font-medium">Explore</h3>
            <ul className="mt-2 grid grid-flow-col grid-cols-[auto_1fr] grid-rows-4 gap-x-7 lg:gap-x-10">
              {navigation.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={`flex min-h-9 w-fit items-center ${textLinkClassName}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="clash-display font-medium">Connect</h3>
            <a
              href="https://www.linkedin.com/in/megan-manicom-authorstrategist/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-12 items-center gap-3 rounded-full border border-[#FFFFF3]/25 px-3.5 font-semibold hover:border-[#D9B061] hover:bg-[#D9B061]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4BA6A]"
            >
              <FiLinkedin
                aria-hidden="true"
                className="text-[#E4BA6A]"
                size="1.125em"
              />
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
              <FiArrowUpRight
                data-button-arrow="up-right"
                aria-hidden="true"
                size="1em"
              />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-[#FFFFF3]/15 py-5 text-sm text-[#D2CEC5]">
          <p>© 2026 Megan Manicom. All rights reserved.</p>
          <nav aria-label="Legal links">
            <ul className="flex flex-wrap gap-x-5">
              {legalLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={`inline-block py-1.5 ${textLinkClassName}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
