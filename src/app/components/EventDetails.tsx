"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { UpcomingEvent } from "@/lib/event-types";

export type EventDetailsEvent = UpcomingEvent & {
  isCreator: boolean;
};

function getErrorMessage(result: unknown, fallback: string) {
  return typeof result === "object" &&
    result !== null &&
    "error" in result &&
    typeof result.error === "string"
    ? result.error
    : fallback;
}

export default function EventDetails({
  event,
  serverUrl,
}: {
  event: EventDetailsEvent;
  serverUrl: string;
}) {
  const [isJoined, setIsJoined] = useState(event.isJoined ?? false);
  const [participantCount, setParticipantCount] = useState(
    event.participantCount,
  );
  const [isJoining, setIsJoining] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function joinEvent() {
    setErrorMessage("");
    setIsJoining(true);
    try {
      const response = await fetch(
        new URL(
          `/api/events/${encodeURIComponent(event.id)}/join`,
          serverUrl,
        ),
        { method: "POST", credentials: "include" },
      );
      const result: unknown = await response.json();
      if (!response.ok) {
        throw new Error(getErrorMessage(result, "Unable to join this event."));
      }
      if (
        typeof result !== "object" ||
        result === null ||
        !("participantCount" in result) ||
        typeof result.participantCount !== "number"
      ) {
        throw new Error("The join event response was not valid.");
      }

      setParticipantCount(result.participantCount);
      setIsJoined(true);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to join this event.",
      );
    } finally {
      setIsJoining(false);
    }
  }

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
          {participantCount} {participantCount === 1 ? "person" : "people"}{" "}
          joined
        </p>
        {event.isCreator ? (
          <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl bg-emerald-50 px-5 py-3 dark:bg-emerald-950/50">
            <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">
              You created this event.
            </p>
            <Link
              href="/manage-events"
              className="text-sm font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-200"
            >
              Manage your event
            </Link>
          </div>
        ) : (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void joinEvent()}
              disabled={isJoining || isJoined}
              className={
                isJoined
                  ? "inline-flex h-11 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 px-5 text-sm font-semibold text-emerald-800 disabled:cursor-default dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300"
                  : "inline-flex h-11 items-center justify-center rounded-full bg-emerald-700 px-5 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
              }
            >
              {isJoining ? "Joining..." : isJoined ? "Joined" : "Join event"}
            </button>
            {isJoined && (
              <Link
                href="/joined-events"
                className="text-sm font-semibold text-emerald-700 hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-200"
              >
                View joined events
              </Link>
            )}
          </div>
        )}
        {errorMessage && (
          <p
            role="alert"
            className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300"
          >
            {errorMessage}
          </p>
        )}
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
