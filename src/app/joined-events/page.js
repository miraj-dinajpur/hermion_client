"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { CalendarDays, MapPin, CalendarCheck, ArrowRight } from "lucide-react";

const JoinedEventsPage = () => {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [joinedEvents, setJoinedEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Protect page and fetch joined events
  useEffect(() => {
    if (isPending) return;

    if (!user?.email) {
      toast.error("Please sign in to view your joined events!");
      router.replace("/signin");
      return;
    }

    const fetchJoinedEvents = async () => {
      try {
        setIsLoading(true);

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/joined-events?email=${encodeURIComponent(user.email)}`,
          {
            cache: "no-store",
          },
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to fetch joined events!");
        }

        setJoinedEvents(data.joinedEvents || []);
      } catch (error) {
        console.error("Joined Events Error:", error);
        toast.error(error.message || "Unable to load joined events!");
      } finally {
        setIsLoading(false);
      }
    };

    fetchJoinedEvents();
  }, [isPending, user?.email, router]);

  // Loading state
  if (isPending || isLoading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#f8faff]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600" />
      </main>
    );
  }

  if (!user) return null;

  return (
    <main className="min-h-screen bg-[#f8faff] dark:bg-gray-700 px-5 py-14">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-200">
            <CalendarCheck size={27} />
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Joined{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Events
            </span>
          </h1>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            Keep track of the community events you have joined.
          </p>
        </div>

        {/* Joined Events */}
        {joinedEvents.length === 0 ? (
          <div className="rounded-3xl border border-slate-100 bg-white px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 text-purple-600">
              <CalendarDays size={32} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              You Haven't Joined Any Events
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
              Explore upcoming community events and join activities that
              interest you.
            </p>

            <Link
              href="/events"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-purple-100 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Explore Events
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          <>
            {/* Event Count */}
            <div className="mb-7 flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-600">
                Your Joined Activities
              </p>

              <span className="rounded-full bg-purple-50 px-4 py-2 text-xs font-bold text-purple-600">
                {joinedEvents.length} Events
              </span>
            </div>

            {/* Event Cards */}
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {joinedEvents.map((joined) => {
                const event = joined.event;

                return (
                  <article
                    key={joined._id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-100/50"
                  >
                    {/* Thumbnail */}
                    <div className="relative h-56 overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100">
                      {event?.thumbnail ? (
                        <img
                          src={event.thumbnail}
                          alt={event.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <CalendarDays size={48} className="text-purple-400" />
                        </div>
                      )}

                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-purple-700 shadow-sm">
                        {event?.eventType}
                      </span>
                    </div>

                    {/* Event Information */}
                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="line-clamp-2 text-lg font-bold text-slate-900 transition group-hover:text-blue-600">
                        {event?.title}
                      </h2>

                      <div className="mt-5 space-y-3">
                        <p className="flex items-center gap-2 text-sm text-slate-500">
                          <MapPin
                            size={17}
                            className="shrink-0 text-purple-500"
                          />
                          <span className="line-clamp-1">
                            {event?.location}
                          </span>
                        </p>

                        <p className="flex items-center gap-2 text-sm text-slate-500">
                          <CalendarDays
                            size={17}
                            className="shrink-0 text-blue-500"
                          />

                          {event?.eventDate
                            ? new Date(event.eventDate).toLocaleDateString(
                                "en-GB",
                                {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                },
                              )
                            : "Date unavailable"}
                        </p>
                      </div>

                      <Link
                        href={`/events/${joined.eventId}`}
                        className=" mt-5 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-sm font-bold text-white transition hover:shadow-lg hover:shadow-purple-200"
                      >
                        View Event
                        <ArrowRight size={17} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </main>
  );
};

export default JoinedEventsPage;
