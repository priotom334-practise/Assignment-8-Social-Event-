import type { Metadata } from "next";
import JoinedEventsList from "@/app/components/JoinedEventsList";
import { getServerUrl } from "@/lib/server-url";

export const metadata: Metadata = {
  title: "Joined Events | CommunityCare",
  description: "View and manage the community events you have joined.",
};

export default function JoinedEventsPage() {
  return (
    <main className="min-h-[60vh] bg-white dark:bg-slate-950">
      <section className="border-b border-emerald-100 bg-[#f1f8f2] transition-colors dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16 lg:px-8">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
            Your community calendar
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            Joined Events
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
            Keep track of the upcoming events you’re looking forward to.
          </p>
        </div>
      </section>
      <JoinedEventsList serverUrl={getServerUrl()} />
    </main>
  );
}
