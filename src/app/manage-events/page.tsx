import { Suspense } from "react";
import ManageEventsList from "@/app/components/ManageEventsList";
import { requireAuthenticatedUser } from "@/lib/require-authenticated-user";
import { getServerUrl } from "@/lib/server-url";

export default function ManageEventsPage() {
  return (
    <Suspense
      fallback={
        <main className="grid min-h-[calc(100svh-5rem)] place-items-center bg-[#f5faf5] px-6 py-12 dark:bg-slate-950">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Checking your account...
          </p>
        </main>
      }
    >
      <AuthenticatedManageEventsPage />
    </Suspense>
  );
}

async function AuthenticatedManageEventsPage() {
  await requireAuthenticatedUser("/manage-events");

  return <ManageEventsList serverUrl={getServerUrl()} />;
}
