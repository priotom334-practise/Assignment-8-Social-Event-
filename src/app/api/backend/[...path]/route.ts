import { getServerUrl } from "@/lib/server-url";

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

function getEventApiPath(method: string, path: string[]) {
  if (path[0] !== "events") return null;

  const segments = path.slice(1);
  if (segments.length === 0 && ["GET", "POST"].includes(method)) {
    return "/api/events";
  }
  if (
    segments.length === 1 &&
    ["joined", "managed"].includes(segments[0]) &&
    method === "GET"
  ) {
    return `/api/events/${segments[0]}`;
  }
  if (
    segments.length === 1 &&
    /^[a-f\d]{24}$/i.test(segments[0]) &&
    ["GET", "PATCH"].includes(method)
  ) {
    return `/api/events/${segments[0]}`;
  }
  if (
    segments.length === 2 &&
    /^[a-f\d]{24}$/i.test(segments[0]) &&
    segments[1] === "join" &&
    ["POST", "DELETE"].includes(method)
  ) {
    return `/api/events/${segments[0]}/join`;
  }

  return null;
}

async function proxyEventRequest(request: Request, context: RouteContext) {
  const { path } = await context.params;
  const apiPath = getEventApiPath(request.method, path);
  if (!apiPath) {
    return Response.json({ error: "Event API endpoint not found." }, {
      status: 404,
    });
  }

  const headers = new Headers();
  for (const name of ["accept", "content-type", "cookie", "origin"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  try {
    const upstreamUrl = new URL(apiPath, getServerUrl());
    upstreamUrl.search = new URL(request.url).search;
    const upstream = await fetch(upstreamUrl, {
      method: request.method,
      headers,
      body: request.body ? await request.arrayBuffer() : undefined,
      cache: "no-store",
      redirect: "manual",
    });
    const contentType = upstream.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return Response.json(
        {
          error: `The event backend returned a non-JSON response (HTTP ${upstream.status}). Check SERVER_URL and deploy the latest backend.`,
        },
        { status: upstream.ok ? 502 : upstream.status },
      );
    }

    const responseHeaders = new Headers({ "content-type": contentType });
    const cacheControl = upstream.headers.get("cache-control");
    if (cacheControl) responseHeaders.set("cache-control", cacheControl);
    for (const cookie of upstream.headers.getSetCookie()) {
      responseHeaders.append("set-cookie", cookie);
    }

    return new Response(await upstream.arrayBuffer(), {
      status: upstream.status,
      statusText: upstream.statusText,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("Event backend proxy request failed.", error);
    return Response.json(
      { error: "Unable to reach the event backend. Check SERVER_URL." },
      { status: 502 },
    );
  }
}

export const GET = proxyEventRequest;
export const POST = proxyEventRequest;
export const PATCH = proxyEventRequest;
export const DELETE = proxyEventRequest;
