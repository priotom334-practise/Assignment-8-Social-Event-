import Link from "next/link";

const benefits = [
  {
    title: "Find your people",
    description: "Meet neighbors who care about the same things you do.",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
      </>
    ),
  },
  {
    title: "Make time matter",
    description: "Choose an event that fits your interests and schedule.",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18M8 14h3" />
      </>
    ),
  },
  {
    title: "Grow your impact",
    description: "Small acts of care can make a real difference close to home.",
    icon: (
      <>
        <path d="M20 4c-9 0-15 4-15 11a5 5 0 0 0 5 5c7 0 11-7 10-16Z" />
        <path d="M4 21c3-5 7-8 12-11" />
      </>
    ),
  },
];

export default function Banner() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#effbf4] via-[#f7fcf8] to-white px-6 pb-14 pt-16 dark:from-[#09291f] dark:via-[#071a15] dark:to-slate-950 sm:px-8 sm:pb-20 sm:pt-24"
    >
      <div
        aria-hidden="true"
        className="absolute -left-40 -top-32 -z-10 size-[30rem] rounded-full bg-emerald-200/40 blur-3xl dark:bg-emerald-800/20"
      />
      <div
        aria-hidden="true"
        className="absolute -right-36 top-20 -z-10 size-[26rem] rounded-full bg-lime-100/70 blur-3xl dark:bg-lime-900/10"
      />

      <div className="mx-auto max-w-5xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.17em] text-emerald-800 shadow-sm dark:border-emerald-800 dark:bg-slate-900/70 dark:text-emerald-300 sm:text-sm">
          <span aria-hidden="true" className="text-emerald-500">
            ✦
          </span>
          Good starts close to home
        </p>
        <h1
          id="home-hero-heading"
          className="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl"
        >
          Find events that matter.
          <br />
          <span className="text-emerald-700 dark:text-emerald-300">
            Serve your community.
          </span>
          <br className="hidden sm:block" /> Track your impact.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8">
          Discover meaningful local events, meet people who care, and make your
          time count for the place you call home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/upcoming-events"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-emerald-700 px-6 text-sm font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            Explore events <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/create-event"
            className="inline-flex h-12 items-center justify-center rounded-full border border-emerald-300 bg-white/80 px-6 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-emerald-700 dark:bg-slate-900/70 dark:text-emerald-200 dark:hover:bg-slate-800"
          >
            Create an event
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-14 grid max-w-5xl gap-3 sm:grid-cols-3 sm:gap-4">
        {benefits.map((benefit, index) => (
          <article
            key={benefit.title}
            className="flex items-start gap-4 rounded-2xl border border-white/90 bg-white/80 p-5 text-left shadow-sm shadow-emerald-950/5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
          >
            <span
              className={`grid size-11 shrink-0 place-items-center rounded-full ${
                index === 1
                  ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                  : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
              }`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
              >
                {benefit.icon}
              </svg>
            </span>
            <div>
              <h2 className="font-semibold text-slate-900 dark:text-white">
                {benefit.title}
              </h2>
              <p className="mt-1 text-sm leading-5 text-slate-600 dark:text-slate-300">
                {benefit.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
