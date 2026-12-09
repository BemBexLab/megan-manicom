"use client";

import {
  useEffect,
  useRef,
  useState,
  useId,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowUpRight, FiCalendar, FiChevronDown } from "react-icons/fi";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { calendlyBookingUrl } from "@/lib/links";

const fieldClassName =
  "h-[2.625rem] w-full rounded-[0.8125rem] border border-[#C8C8C8] bg-transparent px-3 text-[0.8125rem] text-[#333333] outline-none placeholder:text-[#C6C6C6] focus:border-[#D9B061] focus:ring-1 focus:ring-[#D9B061]/30";

export type ContactService = { value: string; label: string };
type ContactEmailLink = { href: string; label: string };

const defaultEmailLinks: ContactEmailLink[] = [
  {
    href: "mailto:mmanicom85@outlook.com",
    label: "mmanicom85@outlook.com",
  },
  {
    href: "mailto:meganmanicom844@gmail.com",
    label: "meganmanicom844@gmail.com",
  },
];

export type ContactUsProps = {
  eyebrow?: string;
  heading?: string;
  description?: string;
  phone?: { href: string; label: string } | null;
  email?: ContactEmailLink | null;
  emails?: ContactEmailLink[];
  formHeading?: string;
  services?: ContactService[];
  servicePlaceholder?: string;
  serviceErrorMessage?: string;
  placeholders?: Partial<Record<"firstName" | "lastName" | "email" | "phone" | "message", string>>;
  consentLabel?: string;
  privacyLink?: { href: string; label: string };
  termsLink?: { href: string; label: string };
  submitLabel?: string;
  cta?: { label: string; href: string };
};

const defaultServices: ContactService[] = [
  { value: "book-marketing", label: "Book Marketing & Positioning" },
  { value: "book-launch", label: "Book Launch Strategy" },
  { value: "amazon", label: "Amazon Discoverability" },
  { value: "publishing", label: "Editing, Proofreading & KDP Support" },
  { value: "book-design", label: "eBook, Cover & Illustration Design" },
  { value: "author-platform", label: "Author Branding & Platform" },
  { value: "media-outreach", label: "Email, Podcast & Media Outreach" },
  { value: "business-content", label: "Business Content & Social Strategy" },
  { value: "other", label: "Something Else / Not Sure Yet" },
];

export default function ContactUs({
  eyebrow = "Get in Touch",
  heading = "Tell me what you’re building.",
  description = "Share what you’re working on, who you want to reach, your timeline, and the support you’re considering. I’ll help you find the most useful next step.",
  phone = null,
  email,
  emails = defaultEmailLinks,
  formHeading = "A few details about your project",
  services = defaultServices,
  servicePlaceholder = "Choose the closest fit",
  serviceErrorMessage = "Choose the service that best fits your project.",
  placeholders = {},
  consentLabel = "I have read and agree to the",
  privacyLink = { href: "/privacy-policy", label: "Privacy Policy" },
  termsLink = { href: "/terms-of-service", label: "Terms of Service" },
  submitLabel = "Review & Send Enquiry",
  cta = { label: "Tell Me About Your Project", href: calendlyBookingUrl },
}: ContactUsProps) {
  const id = useId();
  const serviceOptionsId = `${id}-service-options`;
  const serviceErrorId = `${id}-service-error`;
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedService, setSelectedService] = useState("");
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const [serviceError, setServiceError] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const serviceDropdownRef = useRef<HTMLDivElement>(null);
  const serviceButtonRef = useRef<HTMLButtonElement>(null);
  const emailLinks = email !== undefined ? (email ? [email] : []) : emails;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const details = section.querySelector("[data-contact-details]");
        const form = section.querySelector("[data-contact-form]");
        const links = section.querySelectorAll("[data-contact-link]");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        });

        if (details) {
          timeline.from(details, {
            x: -18,
            autoAlpha: 0,
            duration: 0.6,
            ease: "power2.out",
          });
        }

        if (form) {
          timeline.from(
            form,
            {
              x: 18,
              autoAlpha: 0,
              duration: 0.6,
              ease: "power2.out",
            },
            "-=0.4",
          );
        }

        if (links.length) {
          timeline.from(
            links,
            {
              y: 10,
              autoAlpha: 0,
              duration: 0.4,
              stagger: 0.08,
              ease: "power2.out",
            },
            "-=0.3",
          );
        }
      }, section);

      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  useEffect(() => {
    if (!isServiceOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!serviceDropdownRef.current?.contains(event.target as Node)) {
        setIsServiceOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [isServiceOpen]);

  const chooseService = (index: number) => {
    const service = services[index];
    if (!service) return;

    setSelectedService(service.value);
    setServiceError(false);
    setIsServiceOpen(false);
    serviceButtonRef.current?.focus();
  };

  const handleServiceKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!services.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!isServiceOpen) {
        const selectedIndex = services.findIndex(
          (service) => service.value === selectedService,
        );
        setActiveServiceIndex(selectedIndex >= 0 ? selectedIndex : 0);
        setIsServiceOpen(true);
      } else {
        setActiveServiceIndex((index) => (index + 1) % services.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!isServiceOpen) {
        const selectedIndex = services.findIndex(
          (service) => service.value === selectedService,
        );
        setActiveServiceIndex(
          selectedIndex >= 0 ? selectedIndex : services.length - 1,
        );
        setIsServiceOpen(true);
      } else {
        setActiveServiceIndex(
          (index) => (index - 1 + services.length) % services.length,
        );
      }
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (isServiceOpen) {
        chooseService(activeServiceIndex);
      } else {
        const selectedIndex = services.findIndex(
          (service) => service.value === selectedService,
        );
        setActiveServiceIndex(selectedIndex >= 0 ? selectedIndex : 0);
        setIsServiceOpen(true);
      }
    } else if (event.key === "Escape" && isServiceOpen) {
      event.preventDefault();
      setIsServiceOpen(false);
    } else if (event.key === "Home" && isServiceOpen) {
      event.preventDefault();
      setActiveServiceIndex(0);
    } else if (event.key === "End" && isServiceOpen) {
      event.preventDefault();
      setActiveServiceIndex(services.length - 1);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedService) {
      setServiceError(true);
      serviceButtonRef.current?.focus();
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(event.currentTarget);
    setSubmissionStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.get("firstName"),
          lastName: formData.get("lastName"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          service: selectedLabel,
          message: formData.get("message"),
          agreeToTerms: formData.has("agreeToTerms"),
        }),
      });

      if (!response.ok) throw new Error("The enquiry could not be sent.");

      form.reset();
      setSelectedService("");
      setServiceError(false);
      setSubmissionStatus("sent");
    } catch {
      setSubmissionStatus("error");
    }
  };

  const selectedLabel =
    services.find((service) => service.value === selectedService)?.label ??
    servicePlaceholder;

  return (
    <section ref={sectionRef} className="section-spacing w-full bg-[#F7F7F7] px-5 sm:px-[5.1%]">
      <div className="mx-auto grid w-full grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">
        <div data-contact-details className="flex min-w-0 flex-col">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-4 w-4 rounded-full border-3 border-[#282828] bg-[#D9B061]"
            />
            <span className="urbanist text-[1rem] text-[#777777]">
              {eyebrow}
            </span>
          </div>

          <h2 className="clash-display my-2 max-w-2xl text-[2rem] sm:text-[clamp(2.25rem,4.2vw,3.5rem)] font-medium leading-[1.05] text-[#282828]">
            {heading}
          </h2>

          <p className="urbanist mt-3 max-w-2xl text-base leading-[1.7] text-[#777777]">
            {description}
          </p>

          <div className="mt-10 flex flex-col gap-3">
            {phone && <a
              data-contact-link
              href={phone.href}
              className="group flex w-fit items-center gap-4 rounded-full text-[#777777] transition-colors hover:text-[#D9B061] focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a36e3d]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D9B061] text-[#282828] transition-colors group-hover:bg-accent-hover">
                <FaPhoneAlt aria-hidden="true" size="0.875rem" />
              </span>
              <span className="urbanist text-[1rem]">{phone.label}</span>
            </a>}
            {emailLinks.map((emailLink) => (
              <a
                key={emailLink.href}
                data-contact-link
                href={emailLink.href}
                className="group flex w-fit items-center gap-4 rounded-full text-[#777777] transition-colors hover:text-[#D9B061] focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a36e3d]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D9B061] text-[#282828] transition-colors group-hover:bg-accent-hover">
                  <FaEnvelope aria-hidden="true" size="0.875rem" />
                </span>
                <span className="urbanist min-w-0 break-all text-[1rem]">
                  {emailLink.label}
                </span>
              </a>
            ))}
          </div>
          {cta && (
            <a
              data-contact-link
              href={cta.href}
              className="group mt-3 flex w-fit items-center gap-4 rounded-full text-[#777777] transition-colors hover:text-[#946A24] focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a36e3d]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D9B061] text-[#282828] transition-colors group-hover:bg-accent-hover">
                <FiCalendar aria-hidden="true" size="0.875rem" />
              </span>
              <span className="urbanist inline-flex items-center gap-1.5 text-[1rem] underline decoration-[#D9B061] decoration-1 underline-offset-4">
                {cta.label}
                <FiArrowUpRight aria-hidden="true" size="0.875rem" />
              </span>
            </a>
          )}
        </div>

        <div data-contact-form className="min-w-0">
          <h3 className="clash-display break-words text-[clamp(1.125rem,2vw,1.375rem)] font-medium leading-tight text-[#282828]">
            {formHeading}
          </h3>
          <p className="urbanist mt-2 text-sm leading-[1.5] text-[#777777]">
            Send me a few details about your project, and I’ll get back to you by email.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-5 flex flex-col gap-[0.625rem]"
          >
            <div className="grid grid-cols-1 gap-[0.625rem] sm:grid-cols-2">
              <input
                className={fieldClassName}
                type="text"
                name="firstName"
                placeholder={placeholders.firstName ?? "First name"}
                aria-label={placeholders.firstName ?? "First name"}
                autoComplete="given-name"
                required
              />
              <input
                className={fieldClassName}
                type="text"
                name="lastName"
                placeholder={placeholders.lastName ?? "Last name"}
                aria-label={placeholders.lastName ?? "Last name"}
                autoComplete="family-name"
                required
              />
            </div>
            <input
              className={fieldClassName}
              type="email"
              name="email"
              placeholder={placeholders.email ?? "Email address"}
              aria-label={placeholders.email ?? "Email"}
              autoComplete="email"
              required
            />
            <input
              className={fieldClassName}
              type="tel"
              name="phone"
              placeholder={placeholders.phone ?? "Phone (optional)"}
              aria-label={placeholders.phone ?? "Phone number"}
              autoComplete="tel"
            />

            <div className="relative" ref={serviceDropdownRef}>
              <input type="hidden" name="service" value={selectedService} />
              <button
                ref={serviceButtonRef}
                type="button"
                role="combobox"
                aria-label={servicePlaceholder}
                aria-haspopup="listbox"
                aria-expanded={isServiceOpen}
                aria-controls={serviceOptionsId}
                aria-activedescendant={
                  isServiceOpen
                    ? `${id}-service-option-${activeServiceIndex}`
                    : undefined
                }
                aria-required="true"
                disabled={!services.length}
                aria-invalid={serviceError}
                aria-describedby={
                  serviceError ? serviceErrorId : undefined
                }
                onClick={() => {
                  if (!isServiceOpen) {
                    const selectedIndex = services.findIndex(
                      (service) => service.value === selectedService,
                    );
                    setActiveServiceIndex(
                      selectedIndex >= 0 ? selectedIndex : 0,
                    );
                  }
                  setIsServiceOpen((open) => !open);
                }}
                onKeyDown={handleServiceKeyDown}
                style={{ color: selectedService ? "#333333" : "#C6C6C6" }}
                className={`flex ${fieldClassName} items-center justify-between text-left transition-[background-color,border-color,box-shadow] hover:border-[#D9B061] hover:bg-[#FFFCF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a36e3d] ${
                  isServiceOpen || serviceError
                    ? "border-[#D9B061] ring-1 ring-[#D9B061]/30"
                    : ""
                }`}
              >
                <span>{selectedLabel}</span>
                <FiChevronDown
                  aria-hidden="true"
                  size="0.875rem"
                  className={`shrink-0 text-[#C6C6C6] transition-transform duration-200 ${
                    isServiceOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isServiceOpen && (
                <div
                  id={serviceOptionsId}
                  role="listbox"
                  aria-label="Available services"
                  className="absolute left-0 right-0 top-[calc(100%+0.375rem)] z-30 max-h-[min(13.75rem,40vh)] max-w-full overflow-y-auto overscroll-contain rounded-[0.8125rem] border border-[#E5E5E5] bg-white p-1.5 shadow-[0_0.5rem_1.25rem_rgba(0,0,0,0.12)]"
                >
                  {services.map((service, index) => {
                    const isSelected = selectedService === service.value;
                    const isActive = activeServiceIndex === index;

                    return (
                      <div
                        id={`${id}-service-option-${index}`}
                        key={service.value}
                        role="option"
                        aria-selected={isSelected}
                        onMouseEnter={() => setActiveServiceIndex(index)}
                        onClick={() => chooseService(index)}
                        className={`urbanist cursor-pointer rounded-[0.5625rem] px-3 py-2.5 text-[0.8125rem] transition-colors ${
                          isActive || isSelected
                            ? "bg-[#F8F2EC] text-[#8F633D]"
                            : "text-[#444444] hover:bg-[#FAF7F3]"
                        }`}
                      >
                        {service.label}
                      </div>
                    );
                  })}
                </div>
              )}

              {serviceError && (
                <p
                  id={serviceErrorId}
                  className="urbanist mt-1 text-base text-red-600"
                >
                  {serviceErrorMessage}
                </p>
              )}
            </div>

            <textarea
              className="h-[6.0625rem] w-full resize-none rounded-[0.8125rem] border border-[#C8C8C8] bg-transparent px-3 py-3 text-[0.8125rem] text-[#333333] outline-none placeholder:text-[#C6C6C6] focus:border-[#D9B061] focus:ring-1 focus:ring-[#D9B061]/30"
              name="message"
              placeholder={placeholders.message ?? "Tell me what you’re working on and what kind of help you need."}
              aria-label={placeholders.message ?? "Message"}
              required
            />

            {submissionStatus === "sent" && (
              <p role="status" className="urbanist text-sm text-green-700">
                Thanks for getting in touch. I’ll read through your details and reply as soon as I can.
              </p>
            )}
            {submissionStatus === "error" && (
              <div role="alert" className="urbanist text-sm leading-[1.6] text-red-700">
                <p>I couldn’t send your enquiry just now. You can email me directly:</p>
                <div className="mt-1 flex flex-col items-start gap-1">
                  <a className="underline underline-offset-2" href="mailto:mmanicom85@outlook.com">
                    mmanicom85@outlook.com
                  </a>
                  <a className="underline underline-offset-2" href="mailto:meganmanicom844@gmail.com">
                    meganmanicom844@gmail.com
                  </a>
                </div>
              </div>
            )}

            <label className="mt-1 flex items-center gap-2 text-[0.8125rem] leading-[1.5] text-[#444444]">
              <input
                type="checkbox"
                name="agreeToTerms"
                required
                className="h-4 w-4 shrink-0 rounded-[0.1875rem] accent-[#D9B061]"
              />
              <span className="urbanist">
                {consentLabel}{" "}
                <a
                  href={privacyLink.href}
                  className="transition-colors hover:text-[#A87932] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#a36e3d]"
                >
                  {privacyLink.label}
                </a>{" "}
                and{" "}
                <a
                  href={termsLink.href}
                  className="transition-colors hover:text-[#A87932] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#a36e3d]"
                >
                  {termsLink.label}
                </a>
              </span>
            </label>

            <button
              type="submit"
              disabled={submissionStatus === "sending"}
              className="urbanist mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-[#D9B061] py-1.5 pl-4 pr-1.5 text-[1rem] font-medium text-[#282828] shadow-[0_0.5rem_1.125rem_rgba(0,0,0,0.18)] transition-all duration-200 hover:bg-accent-hover hover:shadow-[0_0.6875rem_1.25rem_rgba(0,0,0,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282828] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submissionStatus === "sending" ? "Sending..." : submitLabel}
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#282828] text-lg leading-none text-[#D9B061]">
                <FiArrowUpRight data-button-arrow="up-right" aria-hidden="true" />
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
