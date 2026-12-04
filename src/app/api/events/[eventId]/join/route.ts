import { auth, authOrigin } from "@/lib/auth";
import { eventsCollection } from "@/lib/events";
import { ObjectId } from "mongodb";

function isAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return (
    !origin ||
    origin === new URL(request.url).origin ||
    origin === authOrigin
  );
}

async function getEventId(context: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await context.params;
  return /^[a-f\d]{24}$/i.test(eventId) ? new ObjectId(eventId) : null;
}

async function getAuthenticatedUser(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers });
  return session?.user ?? null;
}

export async function POST(
  request: Request,
  context: { params: Promise<{ eventId: string }> },
) {
  if (!isAllowedOrigin(request)) {
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const eventId = await getEventId(context);
  if (!eventId) {
    return Response.json({ error: "Event not found." }, { status: 404 });
  }

  try {
    const user = await getAuthenticatedUser(request);
    if (!user) {
      return Response.json(
        { error: "Please log in to join this event." },
        { status: 401 },
      );
    }

    const now = new Date();
    const result = await eventsCollection.updateOne(
      {
        _id: eventId,
        eventDate: { $gt: now },
        joinedUserIds: { $ne: user.id },
      },
      { $addToSet: { joinedUserIds: user.id } },
    );
    const event = await eventsCollection.findOne(
      { _id: eventId },
      { projection: { eventDate: 1, joinedUserIds: 1 } },
    );

    if (!event) {
      return Response.json({ error: "Event not found." }, { status: 404 });
    }
    if (event.eventDate <= now) {
      return Response.json(
        { error: "This event has already passed." },
        { status: 409 },
      );
    }
    if (result.matchedCount === 0 && !event.joinedUserIds?.includes(user.id)) {
      return Response.json(
        { error: "Unable to join this event. Please try again." },
        { status: 409 },
      );
    }

    return Response.json({
      success: true,
      isJoined: true,
      participantCount: event.joinedUserIds?.length ?? 0,
    });
  } catch (error) {
    console.error("Unable to join event.", error);
    return Response.json(
      { error: "Unable to join this event. Please try again." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ eventId: string }> },
) {
  if (!isAllowedOrigin(request)) {
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const eventId = await getEventId(context);
  if (!eventId) {
    return Response.json({ error: "Event not found." }, { status: 404 });
  }

  try {
    const user = await getAuthenticatedUser(request);
    if (!user) {
      return Response.json(
        { error: "Please log in to manage joined events." },
        { status: 401 },
      );
    }

    const now = new Date();
    await eventsCollection.updateOne(
      {
        _id: eventId,
        eventDate: { $gt: now },
        joinedUserIds: user.id,
      },
      { $pull: { joinedUserIds: user.id } },
    );
    const event = await eventsCollection.findOne(
      { _id: eventId },
      { projection: { eventDate: 1, joinedUserIds: 1 } },
    );

    if (!event) {
      return Response.json({ error: "Event not found." }, { status: 404 });
    }
    if (event.eventDate <= now) {
      return Response.json(
        { error: "This event has already passed." },
        { status: 409 },
      );
    }

    return Response.json({
      success: true,
      isJoined: false,
      participantCount: event.joinedUserIds?.length ?? 0,
    });
  } catch (error) {
    console.error("Unable to leave event.", error);
    return Response.json(
      { error: "Unable to leave this event. Please try again." },
      { status: 500 },
    );
  }
}
