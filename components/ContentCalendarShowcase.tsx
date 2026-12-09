"use client";

import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiFileText,
  FiInstagram,
  FiLinkedin,
} from "react-icons/fi";
import { useSectionReveal } from "@/components/social-media/useSectionReveal";

const samplePosts = [
  {
    day: "Monday",
    theme: "A useful insight",
    format: "Carousel",
    channels: "LinkedIn · Instagram",
    goal: "Educate",
    state: "Draft",
  },
  {
    day: "Wednesday",
    theme: "Behind the work",
    format: "Short-form video",
    channels: "Instagram · Facebook",
    goal: "Build familiarity",
    state: "In review",
  },
  {
    day: "Friday",
    theme: "An invitation to connect",
    format: "Graphic + caption",
    channels: "LinkedIn · Facebook",
    goal: "Invite action",
    state: "Scheduled",
  },
];

export default function ContentCalendarShowcase() {
  const sectionRef = useSectionReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="content-calendar"
      aria-labelledby="content-calendar-heading"
      className="section-spacing w-full bg-[#F5F5F5] px-5 sm:px-[5.1%]"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-9 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-start lg:gap-10 xl:gap-14">
        <div data-reveal-item className="xl:sticky xl:top-28">
          <div className="flex items-center gap-2 text-[#946A24]">
            <FiCalendar aria-hidden="true" size={17} />
            <p className="urbanist text-sm font-medium sm:text-base">
              Content calendars
            </p>
          </div>
          <h2
            id="content-calendar-heading"
            className="clash-display mt-3 text-balance text-[2rem] font-medium leading-[1.15] text-[#282828] sm:text-[clamp(2.25rem,4.2vw,3.5rem)]"
          >
            I make consistency easier with a clear plan.
          </h2>
          <p className="urbanist mt-4 text-base leading-[1.75] text-[#666666]">
            I connect each post to a purpose and make it clear what I’m
            creating, what needs review, and what’s ready to schedule.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[#E2DED5] bg-white p-4">
              <FiFileText
                aria-hidden="true"
                size={18}
                className="text-[#946A24]"
              />
              <p className="urbanist mt-3 text-xs text-[#85817A]">Each post has</p>
              <p className="clash-display mt-1 text-base font-medium text-[#282828]">
                A clear purpose
              </p>
            </div>
            <div className="rounded-2xl border border-[#E2DED5] bg-white p-4">
              <FiClock
                aria-hidden="true"
                size={18}
                className="text-[#946A24]"
              />
              <p className="urbanist mt-3 text-xs text-[#85817A]">The plan tracks</p>
              <p className="clash-display mt-1 text-base font-medium text-[#282828]">
                Review to publish
              </p>
            </div>
          </div>
        </div>

        <div
          data-reveal-item
          className="overflow-hidden rounded-[1.5rem] border border-[#E4E0D8] bg-white shadow-[0_1.25rem_3rem_rgba(40,40,40,0.08)]"
        >
          <div className="flex flex-col gap-4 border-b border-[#EAE7E1] bg-[#FBFAF7] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
            <div>
              <p className="urbanist text-xs font-semibold uppercase tracking-[0.12em] text-[#946A24]">
                Sample posting schedule
              </p>
              <h3 className="clash-display mt-1 text-xl font-medium text-[#282828] sm:text-2xl">
                One example week
              </h3>
            </div>
            <span className="urbanist w-fit rounded-full border border-[#E1D7C4] bg-white px-3 py-1.5 text-xs text-[#765A2D]">
              Illustrative sample
            </span>
          </div>

          <div className="divide-y divide-[#EEECE7]">
            {samplePosts.map((post, index) => (
              <article
                key={post.day}
                className="grid gap-4 p-5 sm:grid-cols-[5.75rem_minmax(0,1fr)] sm:items-center sm:px-6 xl:grid-cols-[5.75rem_minmax(0,1fr)_auto]"
              >
                <div className="flex items-center gap-3 sm:block">
                  <span className="clash-display text-2xl font-medium leading-none text-[#282828]">
                    0{index + 1}
                  </span>
                  <p className="urbanist mt-0.5 text-xs font-medium text-[#8A867F] sm:mt-2">
                    {post.day}
                  </p>
                </div>

                <div className="min-w-0">
                  <h4 className="clash-display text-lg font-medium text-[#282828]">
                    {post.theme}
                  </h4>
                  <div className="urbanist mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#777777]">
                    <span>{post.format}</span>
                    <span aria-hidden="true" className="text-[#C8C3B8]">
                      /
                    </span>
                    <span className="inline-flex min-w-0 flex-wrap items-center gap-1.5">
                      {post.channels.includes("LinkedIn") ? (
                        <FiLinkedin aria-hidden="true" size={13} />
                      ) : (
                        <FiInstagram aria-hidden="true" size={13} />
                      )}
                      {post.channels}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:col-start-2 xl:col-start-auto xl:justify-end">
                  <span className="urbanist rounded-full bg-[#F3F0E9] px-3 py-1 text-xs text-[#625D53]">
                    {post.goal}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#777777]">
                    <FiCheckCircle
                      aria-hidden="true"
                      size={14}
                      className="text-[#8A6A35]"
                    />
                    {post.state}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="border-t border-[#EAE7E1] px-5 py-4 sm:px-6">
            <p className="urbanist text-xs leading-[1.6] text-[#85817A]">
            This is an illustration of how I organize a week. I tailor posting
            days, channels, formats, and cadence to each client&apos;s audience,
            goals, and capacity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
