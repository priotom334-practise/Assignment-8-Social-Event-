import { unstable_rethrow } from "next/navigation";
import { auth, authOrigin } from "@/lib/auth";
import {
  eventTypes,
  isEventTime,
  type EventType,
} from "@/lib/event-types";
import { eventsCollection } from "@/lib/events";
import { ObjectId } from "mongodb";

function isEventType(value: unknown): value is EventType {
  return (
    typeof value === "string" &&
    eventTypes.some((eventType) => eventType === value)
  );
}

function isAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return (
    !origin ||
    origin === new URL(request.url).origin ||
    origin === authOrigin
  );
}

export async function GET(
  request: Request,
  context: { params: Promise<{ eventId: string }> },
) {
  const { eventId } = await context.params;
  if (!/^[a-f\d]{24}$/i.test(eventId)) {
    return Response.json({ error: "Event not found." }, { status: 404 });
  }

  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session) {
      return Response.json(
        { error: "Please log in to view event details." },
        { status: 401 },
      );
    }

    const event = await eventsCollection.findOne({
      _id: new ObjectId(eventId),
      eventDate: { $gt: new Date() },
    });

    if (!event) {
      return Response.json({ error: "Event not found." }, { status: 404 });
    }

    return Response.json({
      event: {
        id: event._id.toHexString(),
        title: event.title,
        description: event.description,
        eventType: event.eventType,
        thumbnailUrl: event.thumbnailUrl,
        location: event.location,
        eventDate: event.eventDate.toISOString(),
        participantCount: event.joinedUserIds?.length ?? 0,
        isCreator: session.user.id === event.createdByUserId,
        isJoined: (event.joinedUserIds ?? []).includes(session.user.id),
      },
    });
  } catch (error) {
    unstable_rethrow(error);
    console.error("Unable to load event details.", error);
    return Response.json(
      { error: "Unable to load event details." },
      { status: 500 },
    );
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ eventId: string }> },
) {
  if (!isAllowedOrigin(request)) {
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const { eventId } = await context.params;
  if (!/^[a-f\d]{24}$/i.test(eventId)) {
    return Response.json({ error: "Event not found." }, { status: 404 });
  }

  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session) {
      return Response.json(
        { error: "Please log in to edit an event." },
        { status: 401 },
      );
    }

    let payload: unknown;
    try {
      payload = await request.json();
    } catch {
      return Response.json({ error: "Invalid event data." }, { status: 400 });
    }
    if (typeof payload !== "object" || payload === null) {
      return Response.json({ error: "Invalid event data." }, { status: 400 });
    }

    const data = payload as Record<string, unknown>;
    const title = typeof data.title === "string" ? data.title.trim() : "";
    const description =
      typeof data.description === "string" ? data.description.trim() : "";
    const eventType = data.eventType;
    const location = typeof data.location === "string" ? data.location.trim() : "";
    const eventDate =
      typeof data.eventDate === "string" ? new Date(data.eventDate) : null;
    const eventTime = data.eventTime;

    if (title.length < 3 || title.length > 120) {
      return Response.json(
        { error: "Title must be between 3 and 120 characters." },
        { status: 400 },
      );
    }
    if (description.length < 10 || description.length > 5000) {
      return Response.json(
        { error: "Description must be between 10 and 5,000 characters." },
        { status: 400 },
      );
    }
    if (!isEventType(eventType)) {
      return Response.json({ error: "Choose a valid event type." }, { status: 400 });
    }
    if (location.length < 2 || location.length > 200) {
      return Response.json(
        { error: "Location must be between 2 and 200 characters." },
        { status: 400 },
      );
    }
    if (
      !eventDate ||
      Number.isNaN(eventDate.getTime()) ||
      eventDate <= new Date()
    ) {
      return Response.json(
        { error: "The event date must be in the future." },
        { status: 400 },
      );
    }
    if (!isEventTime(eventTime)) {
      return Response.json(
        { error: "Choose an event time between 9:00 AM and 8:00 PM." },
        { status: 400 },
      );
    }

    const now = new Date();
    const result = await eventsCollection.updateOne(
      {
        _id: new ObjectId(eventId),
        createdByUserId: session.user.id,
        eventDate: { $gt: now },
      },
      {
        $set: {
          title,
          description,
          eventType,
          location,
          eventDate,
        },
      },
    );

    if (result.matchedCount === 0) {
      const event = await eventsCollection.findOne(
        { _id: new ObjectId(eventId), createdByUserId: session.user.id },
        { projection: { eventDate: 1 } },
      );
      if (!event) {
        return Response.json({ error: "Event not found." }, { status: 404 });
      }
      return Response.json(
        { error: "This event has already started and can no longer be edited." },
        { status: 409 },
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Unable to update event.", error);
    return Response.json(
      { error: "Unable to update the event. Please try again." },
      { status: 500 },
    );
  }
}
