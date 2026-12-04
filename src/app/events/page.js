import Link from "next/link";
import { CalendarDays, MapPin, ArrowRight, CalendarX } from "lucide-react";

const EventsPage = async () => {
  let events = [];
  let error = false;

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch events");
    }

    const data = await response.json();
    events = data.events || [];
  } catch (err) {
    console.error("Upcoming Events Error:", err);
    error = true;
  }

  return (
    <main className="min-h-screen bg-[#f8faff] px-5 py-16 transition-colors duration-300 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        {/* Page Heading */}
        <div className="text-center">
          <span className="inline-block rounded-full bg-purple-50 px-4 py-2 text-xs font-bold tracking-wide text-purple-600 dark:bg-purple-950/60 dark:text-purple-300">
            EXPLORE AND PARTICIPATE
          </span>

          <h1 className="mt-5 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            Upcoming{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Events
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
            Discover community events, connect with people and take part in
            meaningful activities.
          </p>
        </div>

        {/* Events Grid */}
        {error ? (
          <div className="mt-14 rounded-2xl border border-red-100 bg-white p-10 text-center dark:border-red-900/50 dark:bg-slate-900">
            <p className="font-semibold text-slate-800 dark:text-slate-100">
              Unable to load events.
            </p>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Please check whether the server is running.
            </p>
          </div>
        ) : events.length === 0 ? (
          <div className="mt-14 flex flex-col items-center rounded-2xl border border-slate-100 bg-white px-5 py-20 text-center dark:border-slate-800 dark:bg-slate-900">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 text-purple-600 dark:from-blue-950 dark:to-purple-950 dark:text-purple-300">
              <CalendarX size={32} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
              No Upcoming Events Yet
            </h2>

            <p className="mt-2 max-w-md text-sm leading-7 text-slate-500 dark:text-slate-400">
              There are no upcoming events at the moment. Check back soon for
              new community activities.
            </p>
          </div>
        ) : (
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event._id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-100/60 dark:border-slate-800 dark:bg-slate-900 dark:hover:shadow-purple-950/30"
              >
                {/* Thumbnail */}
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100 dark:from-slate-800 dark:to-slate-700">
                  {event.thumbnail ? (
                    <img
                      src={event.thumbnail}
                      alt={event.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <CalendarDays
                        size={48}
                        className="text-purple-400 dark:text-purple-300"
                      />
                    </div>
                  )}

                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-purple-700 shadow-sm dark:bg-slate-900/95 dark:text-purple-300">
                    {event.eventType}
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="line-clamp-2 text-lg font-bold text-slate-900 transition group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                    {event.title}
                  </h2>

                  <div className="mt-5 space-y-3">
                    <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <MapPin
                        size={17}
                        className="shrink-0 text-purple-500 dark:text-purple-400"
                      />
                      <span className="line-clamp-1">{event.location}</span>
                    </p>

                    <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <CalendarDays
                        size={17}
                        className="shrink-0 text-blue-500 dark:text-blue-400"
                      />
                      {new Date(event.eventDate).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <Link
                    href={`/events/${event._id}`}
                    className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-sm font-bold text-white transition hover:shadow-lg hover:shadow-purple-200 dark:hover:shadow-purple-950/40"
                  >
                    View Event
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default EventsPage;
