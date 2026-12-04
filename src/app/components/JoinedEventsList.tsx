"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  resolveEventThumbnailUrl,
  type UpcomingEvent,
} from "@/lib/event-types";

function getErrorMessage(result: unknown, fallback: string) {
  return typeof result === "object" &&
    result !== null &&
    "error" in result &&
    typeof result.error === "string"
    ? result.error
    : fallback;
}

export default function JoinedEventsList({
  serverUrl,
}: {
  serverUrl: string;
}) {
  const [events, setEvents] = useState<UpcomingEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [requiresLogin, setRequiresLogin] = useState(false);
  const [leavingEventId, setLeavingEventId] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadEvents() {
      try {
        const response = await fetch(
          new URL("/api/events/joined", serverUrl),
          {
            cache: "no-store",
            credentials: "include",
          },
        );
        const result: unknown = await response.json();

        if (!response.ok) {
          if (response.status === 401 && isActive) setRequiresLogin(true);
          throw new Error(
            getErrorMessage(result, "Unable to load your joined events."),
          );
        }
        if (
          typeof result !== "object" ||
          result === null ||
          !("events" in result) ||
          !Array.isArray(result.events)
        ) {
          throw new Error("The joined events response was not valid.");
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
              : "Unable to load your joined events.",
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

  async function leaveEvent(eventId: string) {
    setErrorMessage("");
    setLeavingEventId(eventId);
    try {
      const response = await fetch(
        new URL(`/api/events/${encodeURIComponent(eventId)}/join`, serverUrl),
        {
          method: "DELETE",
          credentials: "include",
        },
      );
      const result: unknown = await response.json();
      if (!response.ok) {
        throw new Error(getErrorMessage(result, "Unable to leave this event."));
      }
      setEvents((currentEvents) =>
        currentEvents.filter((event) => event.id !== eventId),
      );
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to leave this event.",
      );
    } finally {
      setLeavingEventId(null);
    }
  }

  return (
    <section
      aria-label="Events you have joined"
      className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-8"
    >
      {isLoading ? (
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Loading your events...
        </p>
      ) : errorMessage ? (
        <div
          role="alert"
          className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300"
        >
          {errorMessage}{" "}
          {requiresLogin && (
            <Link href="/login" className="font-semibold underline">
              Log in
            </Link>
          )}
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-emerald-200 bg-emerald-50/50 px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900/60">
          <p className="text-lg font-semibold text-slate-900 dark:text-white">
            You haven’t joined any upcoming events
          </p>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-300">
            Explore what’s happening nearby and join an event that interests
            you.
          </p>
          <Link
            href="/upcoming-events"
            className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-emerald-700 px-5 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            Explore events
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => {
            const eventDate = new Date(event.eventDate);
            return (
            <article
              key={event.id}
              className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <Link
                href={`/upcoming-events/${event.id}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-700"
              >
                <div className="relative h-48 bg-emerald-50 dark:bg-slate-800">
                  <Image
                    src={event.thumbnailUrl}
                    alt={event.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-emerald-800 shadow-sm dark:bg-slate-900/90 dark:text-emerald-300">
                    {event.eventType}
                  </span>
                </div>
                <div className="p-5 pb-2">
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
                  <h2 className="mt-2 text-xl font-bold text-slate-950 group-hover:text-emerald-800 dark:text-white dark:group-hover:text-emerald-300">
                    {event.title}
                  </h2>
                  <p className="mt-3 truncate text-sm text-slate-600 dark:text-slate-300">
                    {event.location}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                    {event.participantCount}{" "}
                    {event.participantCount === 1 ? "person" : "people"} joined
                  </p>
                </div>
              </Link>
              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => void leaveEvent(event.id)}
                  disabled={leavingEventId === event.id}
                  className="mt-3 rounded-full border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:text-emerald-300 dark:hover:bg-slate-800"
                >
                  {leavingEventId === event.id ? "Leaving..." : "Leave event"}
                </button>
              </div>
            </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
