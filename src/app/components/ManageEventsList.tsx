"use client";

import Image from "next/image";
import Link from "next/link";
import { type FormEvent, useEffect, useState } from "react";
import {
  eventTimeSlots,
  eventTypes,
  formatEventTime,
  isEventTime,
  resolveEventThumbnailUrl,
} from "@/lib/event-types";
import type { UpcomingEvent } from "@/lib/event-types";

function getErrorMessage(result: unknown, fallback: string) {
  return typeof result === "object" &&
    result !== null &&
    "error" in result &&
    typeof result.error === "string"
    ? result.error
    : fallback;
}

function getLocalDateTimeValues(value: string) {
  const date = new Date(value);
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  const [dateValue, timeValue] = localDate.toISOString().slice(0, 16).split("T");
  return { dateValue, timeValue };
}

export default function ManageEventsList({
  serverUrl,
}: {
  serverUrl: string;
}) {
  const [events, setEvents] = useState<UpcomingEvent[]>([]);
  const [currentTime, setCurrentTime] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    let isActive = true;

    async function loadEvents() {
      try {
        const response = await fetch(
          new URL("/api/events/managed", serverUrl),
          { cache: "no-store", credentials: "include" },
        );
        const result: unknown = await response.json();
        if (!response.ok) {
          throw new Error(
            getErrorMessage(result, "Unable to load your managed events."),
          );
        }
        if (
          typeof result !== "object" ||
          result === null ||
          !("events" in result) ||
          !Array.isArray(result.events)
        ) {
          throw new Error("The managed events response was not valid.");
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
          setCurrentTime(Date.now());
        }
      } catch (error) {
        if (isActive) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Unable to load your managed events.",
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

  async function saveEvent(event: FormEvent<HTMLFormElement>, eventId: string) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSaving(true);

    const formData = new FormData(event.currentTarget);
    const dateValue = String(formData.get("eventDate") ?? "");
    const eventTime = String(formData.get("eventTime") ?? "");
    const eventDate = new Date(`${dateValue}T${eventTime}`);
    if (
      Number.isNaN(eventDate.getTime()) ||
      eventDate <= new Date() ||
      !isEventTime(eventTime)
    ) {
      setErrorMessage("Choose an event date and time in the future.");
      setIsSaving(false);
      return;
    }

    const eventType = eventTypes.find(
      (type) => type === formData.get("eventType"),
    );
    if (!eventType) {
      setErrorMessage("Choose a valid event type.");
      setIsSaving(false);
      return;
    }

    const payload = {
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
      eventType,
      location: String(formData.get("location") ?? ""),
      eventDate: eventDate.toISOString(),
      eventTime,
    };

    try {
      const response = await fetch(
        new URL(`/api/events/${encodeURIComponent(eventId)}`, serverUrl),
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          credentials: "include",
        },
      );
      const result: unknown = await response.json();
      if (!response.ok) {
        throw new Error(getErrorMessage(result, "Unable to update this event."));
      }

      setEvents((currentEvents) =>
        currentEvents.map((currentEvent) =>
          currentEvent.id === eventId
            ? {
                ...currentEvent,
                ...payload,
                eventDate: payload.eventDate,
              }
            : currentEvent,
        ),
      );
      setEditingEventId(null);
      setSuccessMessage("Your event has been updated.");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to update this event.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="min-h-[calc(100svh-5rem)] bg-[#f5faf5] px-6 py-12 dark:bg-slate-950 sm:px-8">
      <section
        aria-labelledby="manage-events-heading"
        className="mx-auto max-w-7xl"
      >
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              Your community contributions
            </p>
            <h1
              id="manage-events-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
            >
              Manage your events
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Keep event details up to date. Events can be edited until they
              start.
            </p>
          </div>
          <Link
            href="/create-event"
            className="inline-flex h-11 items-center justify-center rounded-full bg-emerald-700 px-5 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            Create an event
          </Link>
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300"
          >
            {errorMessage}
          </p>
        )}
        {successMessage && (
          <p
            role="status"
            className="mb-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
          >
            {successMessage}
          </p>
        )}

        {isLoading ? (
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Loading your events...
          </p>
        ) : events.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-emerald-200 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
            <p className="text-lg font-semibold text-slate-900 dark:text-white">
              You haven’t created any events yet
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Start something meaningful in your community.
            </p>
            <Link
              href="/create-event"
              className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-emerald-700 px-5 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Create your first event
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {events.map((event) => {
              const canEdit =
                currentTime !== null &&
                new Date(event.eventDate).getTime() > currentTime;
              const isEditing = editingEventId === event.id;
              const { dateValue, timeValue } = getLocalDateTimeValues(
                event.eventDate,
              );

              return (
                <article
                  key={event.id}
                  className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="relative h-48 bg-emerald-50 dark:bg-slate-800">
                    <Image
                      src={event.thumbnailUrl}
                      alt={event.title}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition duration-300"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-emerald-800 shadow-sm dark:bg-slate-900/90 dark:text-emerald-300">
                      {event.eventType}
                    </span>
                  </div>

                  {isEditing ? (
                    <form
                      onSubmit={(formEvent) =>
                        void saveEvent(formEvent, event.id)
                      }
                      className="space-y-4 p-5"
                    >
                      <div>
                        <label
                          htmlFor={`title-${event.id}`}
                          className="mb-1 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                        >
                          Event title
                        </label>
                        <input
                          id={`title-${event.id}`}
                          name="title"
                          defaultValue={event.title}
                          minLength={3}
                          maxLength={120}
                          required
                          className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor={`type-${event.id}`}
                            className="mb-1 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                          >
                            Event type
                          </label>
                          <select
                            id={`type-${event.id}`}
                            name="eventType"
                            defaultValue={event.eventType}
                            required
                            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          >
                            {eventTypes.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor={`date-${event.id}`}
                            className="mb-1 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                          >
                            Event date
                          </label>
                          <input
                            id={`date-${event.id}`}
                            name="eventDate"
                            type="date"
                            defaultValue={dateValue}
                            min={
                              currentTime === null
                                ? undefined
                                : getLocalDateTimeValues(
                                    new Date(currentTime).toISOString(),
                                  ).dateValue
                            }
                            required
                            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          />
                        </div>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor={`time-${event.id}`}
                            className="mb-1 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                          >
                            Event time
                          </label>
                          <select
                            id={`time-${event.id}`}
                            name="eventTime"
                            defaultValue={timeValue}
                            required
                            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          >
                            {eventTimeSlots.map((time) => (
                              <option key={time} value={time}>
                                {formatEventTime(time)}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor={`location-${event.id}`}
                            className="mb-1 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                          >
                            Location
                          </label>
                          <input
                            id={`location-${event.id}`}
                            name="location"
                            defaultValue={event.location}
                            minLength={2}
                            maxLength={200}
                            required
                            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor={`description-${event.id}`}
                          className="mb-1 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                        >
                          Description
                        </label>
                        <textarea
                          id={`description-${event.id}`}
                          name="description"
                          defaultValue={event.description}
                          minLength={10}
                          maxLength={5000}
                          rows={3}
                          required
                          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        />
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="submit"
                          disabled={isSaving}
                          className="inline-flex h-10 items-center justify-center rounded-full bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {isSaving ? "Saving..." : "Save changes"}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingEventId(null);
                            setErrorMessage("");
                          }}
                          disabled={isSaving}
                          className="inline-flex h-10 items-center justify-center rounded-full border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="p-5">
                      <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                        {new Intl.DateTimeFormat(undefined, {
                          dateStyle: "medium",
                        }).format(new Date(event.eventDate))}{" "}
                        · {formatEventTime(timeValue)}
                      </p>
                      <h2 className="mt-2 text-xl font-bold text-slate-950 dark:text-white">
                        {event.title}
                      </h2>
                      <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {event.description}
                      </p>
                      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                        {event.location} · {event.participantCount}{" "}
                        {event.participantCount === 1 ? "person" : "people"}{" "}
                        joined
                      </p>
                      {canEdit ? (
                        <button
                          type="button"
                          onClick={() => {
                            setErrorMessage("");
                            setSuccessMessage("");
                            setEditingEventId(event.id);
                          }}
                          className="mt-5 inline-flex h-10 items-center justify-center rounded-full border border-emerald-200 px-4 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 dark:border-slate-700 dark:text-emerald-300 dark:hover:bg-slate-800"
                        >
                          Edit event
                        </button>
                      ) : (
                        <p className="mt-5 text-sm font-medium text-slate-500 dark:text-slate-400">
                          This event has passed and can no longer be edited.
                        </p>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
