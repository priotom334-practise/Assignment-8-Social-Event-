import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import EventDetails, {
  type EventDetailsEvent,
} from "@/app/components/EventDetails";
import {
  resolveEventThumbnailUrl,
} from "@/lib/event-types";
import { requireAuthenticatedUser } from "@/lib/require-authenticated-user";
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
  await requireAuthenticatedUser(
    `/upcoming-events/${encodeURIComponent(eventId)}`,
  );

  const serverUrl = getServerUrl();
  const requestHeaders = await headers();

  const response = await fetch(
    new URL(`/api/events/${encodeURIComponent(eventId)}`, serverUrl),
    {
      cache: "no-store",
      headers: { cookie: requestHeaders.get("cookie") ?? "" },
    },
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
    ...(event as EventDetailsEvent),
    thumbnailUrl: resolveEventThumbnailUrl(
      (event as EventDetailsEvent).thumbnailUrl,
      serverUrl,
    ),
  };
  return <EventDetails event={eventDetails} serverUrl={serverUrl} />;
}
