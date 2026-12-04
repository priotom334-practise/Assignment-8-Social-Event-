export const eventTypes = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Food Drive",
  "Community Gathering",
  "Other",
] as const;

export type EventType = (typeof eventTypes)[number];

export const eventTimeSlots = Array.from({ length: 23 }, (_, index) => {
  const totalMinutes = 9 * 60 + index * 30;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
});

export function isEventTime(value: unknown): value is string {
  return typeof value === "string" && eventTimeSlots.includes(value);
}

export function formatEventTime(value: string) {
  const [hours, minutes] = value.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${period}`;
}

export interface UpcomingEvent {
  id: string;
  title: string;
  description: string;
  eventType: EventType;
  thumbnailUrl: string;
  location: string;
  eventDate: string;
  participantCount: number;
  isJoined?: boolean;
}

export function resolveEventThumbnailUrl(
  thumbnailUrl: string,
  serverUrl: string,
) {
  return new URL(thumbnailUrl, serverUrl).toString();
}
