import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Books", href: "/books" },
  { label: "Social Media Marketing", href: "/social-media-marketing" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#FBFBFB] px-5 pt-14 pb-2 sm:px-[5.1%] sm:pt-16 sm:pb-3 lg:pt-[3.75rem] lg:pb-4">
      <div className="mx-auto w-full">
        <div className="flex flex-col items-center pb-7 sm:pb-8">
          <Link
            href="/"
            className="flex items-center justify-center transition-opacity hover:opacity-80 focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282828]"
            aria-label="Megan Manicom home"
          >
            <Image
              src="/Megan_Manicom_Website.webp"
              alt="Megan Manicom"
              width={126}
              height={84}
              className="h-auto w-[12rem] object-contain sm:w-[14rem]"
            />
          </Link>

          <nav aria-label="Footer navigation" className="mt-7 w-full">
            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-11">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="urbanist text-[1.1875rem] text-[#777777] transition-colors hover:text-[#A87932] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a36e3d]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#DADADA] py-5 text-center sm:flex-row sm:text-left">
          <p className="archivo text-base text-[#777777]">
            {"\u00A9 2026 \u00B7 Megan Manicom \u00B7 All Rights Reserved"}
          </p>
          <nav aria-label="Legal links" className="flex items-center gap-3">
            <Link
              href="/privacy-policy"
              className="archivo text-[1rem] text-[#777777] transition-colors hover:text-[#A87932] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a36e3d]"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-[1rem] text-[#777777]">
              |
            </span>
            <Link
              href="/terms-of-service"
              className="archivo text-[1rem] text-[#777777] transition-colors hover:text-[#A87932] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a36e3d]"
            >
              Terms of Service
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
