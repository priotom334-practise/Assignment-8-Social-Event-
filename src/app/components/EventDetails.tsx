import Image from "next/image";
import Link from "next/link";
import type { UpcomingEvent } from "@/lib/event-types";

export default function EventDetails({ event }: { event: UpcomingEvent }) {
  return (
    <article className="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-16">
      <div className="relative min-h-64 overflow-hidden rounded-3xl bg-emerald-50 dark:bg-slate-800 sm:min-h-96">
        <Image
          src={event.thumbnailUrl}
          alt={event.title}
          fill
          unoptimized
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover"
        />
        <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-emerald-800 shadow-sm dark:bg-slate-900/90 dark:text-emerald-300">
          {event.eventType}
        </span>
      </div>

      <div className="flex flex-col items-start">
        <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
          {new Intl.DateTimeFormat(undefined, {
            dateStyle: "full",
            timeStyle: "short",
          }).format(new Date(event.eventDate))}
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          {event.title}
        </h1>
        <p className="mt-5 whitespace-pre-wrap text-base leading-7 text-slate-600 dark:text-slate-300">
          {event.description}
        </p>
        <p className="mt-6 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5 shrink-0 text-emerald-700 dark:text-emerald-300"
          >
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          {event.location}
        </p>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          {event.participantCount}{" "}
          {event.participantCount === 1 ? "person" : "people"} joined
        </p>
        <Link
          href="/upcoming-events"
          className="mt-7 text-sm font-semibold text-emerald-700 hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-200"
        >
          &larr; Back to upcoming events
        </Link>
      </div>
    </article>
  );
}
