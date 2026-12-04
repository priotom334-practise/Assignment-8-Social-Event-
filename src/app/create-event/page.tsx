import { Suspense } from "react";
import CreateEventForm from "./CreateEventForm";
import { requireAuthenticatedUser } from "@/lib/require-authenticated-user";
import { getServerUrl } from "@/lib/server-url";

export default function CreateEventPage() {
  return (
    <Suspense
      fallback={
        <main className="grid min-h-[calc(100svh-5rem)] place-items-center bg-[#f5faf5] px-6 py-16 dark:bg-slate-950">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Checking your account...
          </p>
        </main>
      }
    >
      <AuthenticatedCreateEventPage />
    </Suspense>
  );
}

async function AuthenticatedCreateEventPage() {
  await requireAuthenticatedUser("/create-event");

  return <CreateEventForm serverUrl={getServerUrl()} />;
}
