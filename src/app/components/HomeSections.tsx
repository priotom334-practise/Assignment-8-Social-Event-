import Image from "next/image";
import Link from "next/link";
import { eventTypes, type EventType } from "@/lib/event-types";

const eventTypeDescriptions: Record<EventType, string> = {
  Cleanup: "Care for parks, streets, and shared spaces.",
  Plantation: "Help grow greener neighborhoods.",
  Donation: "Share useful items and support with neighbors.",
  "Food Drive": "Bring food and care to people who need it.",
  "Community Gathering": "Meet your neighbors and build new connections.",
  Other: "Find another meaningful way to lend a hand.",
};

const volunteerIdeas = [
  {
    title: "Care for the places we share",
    description:
      "Join a cleanup and help make local parks and public spaces welcoming for everyone.",
    image: "/ban4.png",
    imageAlt: "A volunteer helping clean a neighborhood green space",
    label: "Care for nature",
  },
  {
    title: "Help a greener community grow",
    description:
      "Plant trees, nurture a community garden, and make room for a healthier future.",
    image: "/ban2.png",
    imageAlt: "Neighbors planting a young tree together",
    label: "Grow together",
  },
  {
    title: "Show up for your neighbors",
    description:
      "Share what you can and bring a little more care to families in your community.",
    image: "/ban5.png",
    imageAlt: "A volunteer sharing food with children",
    label: "Share kindness",
  },
];

export default function HomeSections() {
  return (
    <>
      <section
        aria-labelledby="interests-heading"
        className="bg-white px-6 py-16 dark:bg-slate-950 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-300 sm:text-sm">
              Start with what you care about
            </p>
            <h2
              id="interests-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
            >
              Choose your area of interest
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
              There are many ways to make a difference. Find the kind of
              community event that feels right for you.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {eventTypes.map((eventType, index) => (
              <Link
                key={eventType}
                href="/upcoming-events"
                className="group flex min-h-28 flex-col items-center justify-center rounded-2xl border border-emerald-100 bg-[#f7fbf8] px-3 py-4 text-center transition hover:-translate-y-1 hover:border-emerald-300 hover:bg-emerald-50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/40"
              >
                <span
                  className={`grid size-10 place-items-center rounded-full text-sm font-bold ${
                    index % 3 === 1
                      ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                      : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                  }`}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 text-sm font-semibold text-slate-800 group-hover:text-emerald-800 dark:text-slate-100 dark:group-hover:text-emerald-300">
                  {eventType}
                </span>
                <span className="sr-only">
                  {eventTypeDescriptions[eventType]}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="volunteer-heading"
        className="bg-[#f1f8f3] px-6 py-16 dark:bg-[#071a15] sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-300 sm:text-sm">
                Good things grow when we do them together
              </p>
              <h2
                id="volunteer-heading"
                className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
              >
                Why get involved?
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
                Bring your time, ideas, and kindness. Every event is a chance
                to make your community stronger.
              </p>
            </div>
            <Link
              href="/upcoming-events"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-200"
            >
              Find an event <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {volunteerIdeas.map((idea) => (
              <article
                key={idea.title}
                className="group overflow-hidden rounded-3xl border border-emerald-100/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/10 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="relative h-56 overflow-hidden bg-emerald-100 dark:bg-slate-800">
                  <Image
                    src={idea.image}
                    alt={idea.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm dark:bg-slate-950/90 dark:text-emerald-300">
                    {idea.label}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                    {idea.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {idea.description}
                  </p>
                  <Link
                    href="/upcoming-events"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:text-emerald-300"
                  >
                    Explore events <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
