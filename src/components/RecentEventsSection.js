import Link from "next/link";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";

const RecentEventsSection = async () => {
  let events = [];

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/events/recent`,
      {
        cache: "no-store",
      },
    );

    if (response.ok) {
      const result = await response.json();
      events = result.events || [];
    }
  } catch (error) {
    console.error("Failed to fetch recent events:", error);
  }

  return (
    <section className="  bg-white px-4 py-16 md:px-8">
      <div className="container mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 font-semibold text-blue-600">
              MAKE A DIFFERENCE
            </p>

            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Recent Upcoming Events
            </h2>

            <p className="mt-3 text-slate-600">
              Discover upcoming events and be part of positive change.
            </p>
          </div>

          <Link
            href="/events"
            className="inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-purple-600"
          >
            View All Events <ArrowRight size={18} />
          </Link>
        </div>

        {/* Events Grid */}
        {events.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event._id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="h-52 overflow-hidden">
                  <img
                    src={event.thumbnail}
                    alt={event.title}
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                </div>

                <div className="space-y-4 p-5">
                  <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                    {event.eventType}
                  </span>

                  <h3 className="line-clamp-1 text-xl font-bold text-slate-900">
                    {event.title}
                  </h3>

                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={17} className="shrink-0 text-blue-600" />
                    <span className="line-clamp-1">{event.location}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <CalendarDays
                      size={17}
                      className="shrink-0 text-blue-600"
                    />
                    <span>
                      {new Date(event.eventDate).toLocaleDateString("en-BD", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <Link
                    href={`/events/${event._id}`}
                    className="block rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-3 text-center font-semibold text-white transition hover:opacity-90"
                  >
                    View Event
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center">
            <h3 className="text-xl font-semibold text-slate-800">
              No Upcoming Events Yet
            </h3>
            <p className="mt-2 text-slate-500">
              New events will appear here when they are created.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default RecentEventsSection;
