"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiArrowUpRight } from "react-icons/fi";
import { calendlyBookingUrl } from "@/lib/links";
import brandLogo from "../public/Megan_Manicom_Website (1).webp";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Work", href: "/work" },
  { name: "Books", href: "/books" },
  { name: "Social Media Marketing", href: "/social-media-marketing" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#282828]/10 bg-[#FFFFF3]/95 shadow-[0_0.3125rem_1.25rem_rgba(40,40,40,0.04)] backdrop-blur-md min-[1200px]:rounded-b-4xl min-[1200px]:border-0 min-[1200px]:bg-transparent min-[1200px]:shadow-none min-[1200px]:backdrop-blur-none">
      <div className="relative mx-auto flex h-[4.5rem] w-full items-center justify-between px-4 sm:px-5 md:h-[6.5rem] md:px-[5%]">
        <Link
          href="/"
          className="flex shrink-0 items-center transition-opacity hover:opacity-80 focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282828]"
        >
          <Image
            src={brandLogo}
            alt="Megan Manicom"
            width={126}
            height={84}
            loading="eager"
            className="h-[5rem] w-[7.5rem] object-contain md:h-[7rem] md:w-[10.5rem]"
          />
        </Link>

        <Suspense fallback={<DesktopNavigationFallback />}>
          <DesktopNavigation />
        </Suspense>

        <Link
          href={calendlyBookingUrl}
          className="urbanist hidden h-[3.25rem] shrink-0 items-center gap-[0.65rem] rounded-full bg-[#D9B061] py-1 pl-[1.1rem] pr-[0.5rem] text-base font-normal text-[#282828] shadow-[0_0.3125rem_0.75rem_rgba(0,0,0,0.16)] transition-all duration-200 hover:bg-accent-hover hover:shadow-[0_0.5rem_1rem_rgba(0,0,0,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282828] min-[1200px]:inline-flex"
        >
          Tell Me About Your Project
          <span className="flex h-[1.9rem] w-[1.9rem] items-center justify-center rounded-full bg-[#282828] text-[#D9B061]">
            <FiArrowUpRight data-button-arrow="up-right" aria-hidden="true" size="1.35rem" />
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="grid h-[3.1625rem] w-[3.1625rem] place-content-center gap-[0.43125rem] text-[#282828] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#282828] min-[1200px]:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          <span
            className={`block h-px w-[1.725rem] bg-[#282828] transition-transform duration-300 ${
              isMenuOpen ? "translate-y-[0.25156rem] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-[1.725rem] bg-[#282828] transition-transform duration-300 ${
              isMenuOpen ? "-translate-y-[0.25156rem] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {isMenuOpen && (
        <Suspense fallback={<MobileMenuFallback />}>
          <MobileMenu onNavigate={() => setIsMenuOpen(false)} />
        </Suspense>
      )}
    </header>
  );
}

function DesktopNavigationFallback() {
  return (
    <nav
      aria-label="Main navigation"
      className="urbanist absolute left-[47%] top-1/2 hidden w-max -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full bg-[#D9B061] p-[0.2rem] shadow-[0_0.3125rem_0.75rem_rgba(0,0,0,0.16)] min-[1200px]:flex min-[1280px]:left-1/2"
    >
      {navLinks.map((link) => (
        <Link
          key={link.name}
          href={link.href}
          aria-label={link.name}
          className="flex h-[2.85rem] shrink-0 items-center justify-center whitespace-nowrap rounded-full px-[0.85rem] text-[0.875rem] font-medium text-[#282828] transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#282828]"
        >
          {link.name}
        </Link>
      ))}
    </nav>
  );
}

function DesktopNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className="urbanist absolute left-[47%] top-1/2 hidden w-max -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full bg-[#D9B061] p-[0.2rem] shadow-[0_0.3125rem_0.75rem_rgba(0,0,0,0.16)] min-[1200px]:flex min-[1280px]:left-1/2"
    >
      {navLinks.map((link) => {
        const isActive =
          pathname === link.href ||
          (link.href !== "/" && pathname.startsWith(`${link.href}/`));

        return (
          <Link
            key={link.name}
            href={link.href}
            aria-label={link.name}
            aria-current={isActive ? "page" : undefined}
            className={`flex h-[2.85rem] shrink-0 items-center justify-center whitespace-nowrap rounded-full px-[0.85rem] text-[0.875rem] font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#282828] ${
              isActive
                ? "bg-[#282828] font-medium text-[#D9B061] shadow-sm hover:bg-[#1E1E1E]"
                : "font-medium text-[#282828] hover:bg-white/10"
            }`}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}

function MobileMenuFallback() {
  return (
    <div
      id="mobile-navigation"
      className="border-t border-[#282828]/10 bg-[#FFFFF3] px-5 pt-1 pb-5 shadow-[0_0.875rem_1.375rem_rgba(40,40,40,0.06)] min-[1200px]:hidden"
    >
      <nav aria-label="Mobile navigation">
        {navLinks.map((link, index) => (
          <Link
            key={link.name}
            href={link.href}
            className="flex items-baseline gap-[1.15rem] border-b border-[#282828]/10 py-[1.00625rem] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#282828]"
          >
            <span className="urbanist w-[1.725rem] text-[0.790625rem] tabular-nums text-[#A87932]">0{index + 1}</span>
            <span className="clash-display text-[1.58125rem] font-medium text-[#282828]">{link.name}</span>
          </Link>
        ))}
        <Link
          href={calendlyBookingUrl}
          className="urbanist mt-[1.15rem] flex items-center justify-between border-y border-[#D9B061]/60 py-[1.00625rem] text-[1.078125rem] font-medium text-[#282828] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#282828]"
        >
          Tell Me About Your Project
          <FiArrowUpRight data-button-arrow="up-right" aria-hidden="true" size="1.4375rem" className="text-[#A87932]" />
        </Link>
      </nav>
    </div>
  );
}

function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();

  return (
    <div
      id="mobile-navigation"
      className="border-t border-[#282828]/10 bg-[#FFFFF3] px-5 pt-1 pb-5 shadow-[0_0.875rem_1.375rem_rgba(40,40,40,0.06)] min-[1200px]:hidden"
    >
      <nav aria-label="Mobile navigation">
        {navLinks.map((link, index) =>
          (() => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(`${link.href}/`));

            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-baseline gap-[1.15rem] border-b border-[#282828]/10 py-[1.00625rem] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#282828] ${
                  isActive
                    ? "text-[#A87932]"
                    : "text-[#282828]"
                }`}
                onClick={onNavigate}
              >
                <span className="urbanist w-[1.725rem] text-[0.790625rem] tabular-nums text-[#A87932]">0{index + 1}</span>
                <span className="clash-display text-[1.58125rem] font-medium">{link.name}</span>
              </Link>
            );
          })(),
        )}
        <Link
          href={calendlyBookingUrl}
          className="urbanist mt-[1.15rem] flex items-center justify-between border-y border-[#D9B061]/60 py-[1.00625rem] text-[1.078125rem] font-medium text-[#282828] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#282828]"
          onClick={onNavigate}
        >
          Tell Me About Your Project
          <FiArrowUpRight data-button-arrow="up-right" aria-hidden="true" size="1.4375rem" className="text-[#A87932]" />
        </Link>
      </nav>
    </div>
  );
}
