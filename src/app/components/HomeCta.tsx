import Link from "next/link";

export default function HomeCta() {
  return (
    <section className="bg-[#f5f8f2] px-6 py-16 transition-colors dark:bg-[#071a15] sm:px-8 sm:py-20 lg:px-8">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-700 via-emerald-800 to-[#052a23] px-6 py-10 shadow-2xl shadow-emerald-950/20 sm:px-10 sm:py-14 lg:px-14">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-36 size-[28rem] rounded-full border-[54px] border-white/[0.06]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-28 left-1/3 size-64 rounded-full bg-lime-300/10 blur-3xl"
        />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime-200 sm:text-sm">
              Your neighborhood is better together
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Make room for a little more good.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-emerald-50/80 sm:text-base sm:leading-7">
              Join a local event or start one of your own. The first step can
              be small; the difference is shared.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/upcoming-events"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-lime-300 px-6 py-3.5 text-sm font-bold text-emerald-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-lime-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore events <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/create-event"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Host an event
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
