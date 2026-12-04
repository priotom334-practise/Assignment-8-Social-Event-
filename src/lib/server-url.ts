import "server-only";

export function getServerUrl() {
  const serverUrl = process.env.SERVER_URL;
  if (!serverUrl) {
    throw new Error("Missing required environment variable: SERVER_URL");
  }

  const parsedUrl = new URL(serverUrl);
  if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
    throw new Error("SERVER_URL must use HTTP or HTTPS.");
  }

  return parsedUrl.origin;
}
