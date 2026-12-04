import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin, Tag } from "lucide-react";

import JoinEventButton from "@/components/JoinEventButton";

const getEventDetails = async (id) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/events/${id}`,
      {
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return null;
    }

    const result = await response.json();

    return result.event || null;
  } catch (error) {
    return null;
  }
};

const EventDetailsPage = async ({ params }) => {
  const { id } = await params;

  const event = await getEventDetails(id);

  if (!event) {
    notFound();
  }

  const formattedDate = new Date(event.eventDate).toLocaleString("en-BD", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Dhaka",
  });

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-10 transition-colors duration-300 dark:bg-slate-950 md:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Back Button */}
        <Link
          href="/events"
          className="mb-6 inline-flex items-center gap-2 font-medium text-blue-600 transition hover:text-purple-600 dark:text-blue-400 dark:hover:text-purple-400"
        >
          <ArrowLeft size={18} />
          Back to Upcoming Events
        </Link>

        {/* Event Details Card */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900">
          {/* Event Image */}
          <div className="h-64 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 md:h-[420px]">
            <img
              src={event.thumbnail}
              alt={event.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="grid gap-10 p-6 md:grid-cols-3 md:p-10">
            {/* Main Information */}
            <div className="space-y-6 md:col-span-2">
              <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                {event.eventType}
              </span>

              <h1 className="text-3xl font-bold leading-tight text-slate-900 dark:text-white md:text-4xl">
                {event.title}
              </h1>

              <div className="space-y-4 border-b border-slate-200 pb-6 dark:border-slate-700">
                <div className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                  <MapPin
                    className="mt-1 shrink-0 text-blue-600 dark:text-blue-400"
                    size={20}
                  />

                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Location
                    </p>
                    <p>{event.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                  <CalendarDays
                    className="mt-1 shrink-0 text-blue-600 dark:text-blue-400"
                    size={20}
                  />

                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Event Date
                    </p>
                    <p>{formattedDate}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                  <Tag
                    className="mt-1 shrink-0 text-blue-600 dark:text-blue-400"
                    size={20}
                  />

                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Event Type
                    </p>
                    <p>{event.eventType}</p>
                  </div>
                </div>
              </div>

              {/* Event Description */}
              <div>
                <h2 className="mb-3 text-2xl font-bold text-slate-900 dark:text-white">
                  About This Event
                </h2>

                <p className="whitespace-pre-line leading-8 text-slate-600 dark:text-slate-300">
                  {event.description}
                </p>
              </div>
            </div>

            {/* Join Event Section */}
            <div>
              <div className="sticky top-24 rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-colors duration-300 dark:border-slate-700 dark:bg-slate-800">
                <h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">
                  Join This Event
                </h2>

                <p className="mb-6 leading-7 text-slate-600 dark:text-slate-300">
                  Be a part of this initiative and help make a positive
                  difference in your community.
                </p>

                <JoinEventButton eventId={id} />

                <p className="mt-4 text-center text-xs text-slate-500 dark:text-slate-400">
                  Sign in is required to join this event.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventDetailsPage;
