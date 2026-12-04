import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import EventDetails from "@/app/components/EventDetails";
import {
  resolveEventThumbnailUrl,
  type UpcomingEvent,
} from "@/lib/event-types";
import { getServerUrl } from "@/lib/server-url";

export const metadata: Metadata = {
  title: "Event Details | CommunityCare",
  description: "See event details and join your neighbors.",
};

export default function EventDetailsPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  return (
    <main className="min-h-[60vh] bg-white dark:bg-slate-950">
      <Suspense
        fallback={
          <p
            className="mx-auto max-w-7xl px-6 py-10 text-slate-600 dark:text-slate-300"
            role="status"
          >
            Loading event...
          </p>
        }
      >
        <EventDetailsContent params={params} />
      </Suspense>
    </main>
  );
}

async function EventDetailsContent({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  const serverUrl = getServerUrl();

  const response = await fetch(
    new URL(`/api/events/${encodeURIComponent(eventId)}`, serverUrl),
    { cache: "no-store" },
  );
  if (!response.ok) notFound();

  const result: unknown = await response.json();
  const event =
    typeof result === "object" &&
    result !== null &&
    "event" in result
      ? (result.event as unknown)
      : result;

  if (
    typeof event !== "object" ||
    event === null ||
    !("id" in event) ||
    typeof event.id !== "string"
  ) {
    notFound();
  }

  const eventDetails = {
    ...(event as UpcomingEvent),
    thumbnailUrl: resolveEventThumbnailUrl(
      (event as UpcomingEvent).thumbnailUrl,
      serverUrl,
    ),
  };
  return <EventDetails event={eventDetails} />;
}
