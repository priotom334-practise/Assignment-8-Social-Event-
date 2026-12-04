"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  resolveEventThumbnailUrl,
  type UpcomingEvent,
} from "@/lib/event-types";

export default function UpcomingEventsList({
  serverUrl,
  limit,
  heading,
}: {
  serverUrl: string;
  limit?: number;
  heading?: string;
}) {
  const [events, setEvents] = useState<UpcomingEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isActive = true;

    async function loadEvents() {
      try {
        const response = await fetch(new URL("/api/events", serverUrl), {
          cache: "no-store",
        });
        const result: unknown = await response.json();
        const responseError =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : undefined;

        if (!response.ok) {
          throw new Error(responseError ?? "Unable to load upcoming events.");
        }
        if (
          typeof result !== "object" ||
          result === null ||
          !("events" in result) ||
          !Array.isArray(result.events)
        ) {
          throw new Error("The events response was not valid.");
        }

        if (isActive) {
          setEvents(
            (result.events as UpcomingEvent[]).map((event) => ({
              ...event,
              thumbnailUrl: resolveEventThumbnailUrl(
                event.thumbnailUrl,
                serverUrl,
              ),
            })),
          );
        }
      } catch (error) {
        if (isActive) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Unable to load upcoming events.",
          );
        }
      } finally {
        if (isActive) setIsLoading(false);
      }
    }

    void loadEvents();
    return () => {
      isActive = false;
    };
  }, [serverUrl]);

  return (
    <section
      id={heading ? "latest-opportunities" : undefined}
      aria-label={heading ? undefined : "Upcoming community events"}
      aria-labelledby={heading ? "recent-upcoming-events-heading" : undefined}
      className={
        heading
          ? "relative isolate overflow-hidden bg-gradient-to-b from-[#f2f8f2] via-[#f8fbf8] to-white py-14 dark:from-[#071a15] dark:via-slate-950 dark:to-slate-950 sm:py-20"
          : "mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-8"
      }
    >
      {heading && (
        <div
          aria-hidden="true"
          className="absolute -right-32 top-0 -z-10 size-96 rounded-full bg-emerald-100/70 blur-3xl dark:bg-emerald-950/30"
        />
      )}
      <div
        className={
          heading ? "relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-8" : ""
        }
      >
        {heading && (
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-300 sm:text-sm">
                Make your next day count
              </p>
              <h2
                id="recent-upcoming-events-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white"
              >
                {heading}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
                Pick a gathering that feels right and make your next free day
                count.
              </p>
            </div>
            <Link
              href="/upcoming-events"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-900 dark:text-emerald-300"
            >
              Explore all events <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
        {isLoading && heading ? (
          <div
            role="status"
            aria-label="Loading upcoming events"
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {Array.from({ length: limit ?? 6 }, (_, index) => (
              <div
                key={index}
                aria-hidden="true"
                className="overflow-hidden rounded-[1.65rem] border border-emerald-100/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="h-52 animate-pulse bg-emerald-100/80 dark:bg-slate-800" />
                <div className="space-y-3 p-5">
                  <div className="h-3 w-1/3 animate-pulse rounded-full bg-emerald-100 dark:bg-slate-800" />
                  <div className="h-5 w-3/4 animate-pulse rounded-full bg-slate-100 dark:bg-slate-800" />
                  <div className="h-3 w-full animate-pulse rounded-full bg-slate-100 dark:bg-slate-800" />
                  <div className="h-3 w-2/3 animate-pulse rounded-full bg-slate-100 dark:bg-slate-800" />
                </div>
              </div>
            ))}
          </div>
        ) : isLoading ? (
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Loading upcoming events...
          </p>
        ) : errorMessage ? (
          <p
            role="alert"
            className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300"
          >
            {errorMessage}
          </p>
        ) : events.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-emerald-200 bg-emerald-50/50 px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900/60">
            <p className="text-lg font-semibold text-slate-900 dark:text-white">
              No upcoming events just yet
            </p>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-300">
              Be the first to bring your community together by creating an event.
            </p>
            <Link
              href="/create-event"
              className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-emerald-700 px-5 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Create an event
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {(limit === undefined ? events : events.slice(0, limit)).map(
              (event) => {
                const eventDate = new Date(event.eventDate);
                return (
                <Link
                  key={event.id}
                  href={`/upcoming-events/${event.id}`}
                  className="group block overflow-hidden rounded-[1.65rem] border border-emerald-100/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="relative h-52 bg-emerald-50 dark:bg-slate-800">
                    <Image
                      src={event.thumbnailUrl}
                      alt={event.title}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-emerald-800 shadow-sm dark:bg-slate-900/90 dark:text-emerald-300">
                      {event.eventType}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                      {new Intl.DateTimeFormat(undefined, {
                        dateStyle: "medium",
                      }).format(eventDate)}
                    </p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {new Intl.DateTimeFormat(undefined, {
                        timeStyle: "short",
                      }).format(eventDate)}
                    </p>
                    <h2 className="mt-2 text-xl font-bold text-slate-950 dark:text-white">
                      {event.title}
                    </h2>
                    <p className="mt-4 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-4 shrink-0 text-emerald-700 dark:text-emerald-300"
                      >
                        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                      <span className="truncate">{event.location}</span>
                    </p>
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                      {event.participantCount}{" "}
                      {event.participantCount === 1 ? "person" : "people"} joined
                    </p>
                    <p className="mt-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                      View event details <span aria-hidden="true">→</span>
                    </p>
                  </div>
                </Link>
                );
              },
            )}
          </div>
        )}
      </div>
    </section>
  );
}
