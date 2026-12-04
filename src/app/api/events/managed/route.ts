import { unstable_rethrow } from "next/navigation";
import { auth } from "@/lib/auth";
import { eventsCollection } from "@/lib/events";

export async function GET(request: Request) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session) {
      return Response.json(
        { error: "Please log in to view your managed events." },
        { status: 401 },
      );
    }

    const events = await eventsCollection
      .find({ createdByUserId: session.user.id })
      .sort({ eventDate: 1 })
      .limit(100)
      .toArray();

    return Response.json({
      events: events.map((event) => ({
        id: event._id.toHexString(),
        title: event.title,
        description: event.description,
        eventType: event.eventType,
        thumbnailUrl: event.thumbnailUrl,
        location: event.location,
        eventDate: event.eventDate.toISOString(),
        participantCount: event.joinedUserIds?.length ?? 0,
      })),
    });
  } catch (error) {
    unstable_rethrow(error);
    console.error("Unable to load managed events.", error);
    return Response.json(
      { error: "Unable to load your managed events." },
      { status: 500 },
    );
  }
}
