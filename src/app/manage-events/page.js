"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import {
  CalendarDays,
  MapPin,
  Pencil,
  Trash2,
  X,
  Save,
  ClipboardList,
} from "lucide-react";

const eventTypes = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Education",
  "Healthcare",
  "Community Support",
  "Other",
];

const getLocalDateTime = (date) => {
  const value = new Date(date);

  const localDate = new Date(
    value.getTime() - value.getTimezoneOffset() * 60000,
  );

  return localDate.toISOString().slice(0, 16);
};

const ManageEventsPage = () => {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    eventType: "",
    thumbnail: "",
    location: "",
    eventDate: "",
  });

  // Protect page and fetch user's events
  useEffect(() => {
    if (isPending) return;

    if (!user) {
      toast.error("Please sign in to manage your events!");
      router.replace("/signin");
      return;
    }

    const fetchMyEvents = async () => {
      try {
        setIsLoading(true);

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/my-events?email=${encodeURIComponent(user.email)}`,
          { cache: "no-store" },
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to fetch events!");
        }

        setEvents(data.myEvents || []);
      } catch (error) {
        console.error("My Events Error:", error);
        toast.error(error.message || "Unable to load your events!");
      } finally {
        setIsLoading(false);
      }
    };

    fetchMyEvents();
  }, [user, isPending, router]);

  // Open edit form
  const handleEdit = (event) => {
    setEditingId(event._id);

    setEditForm({
      title: event.title,
      description: event.description,
      eventType: event.eventType,
      thumbnail: event.thumbnail,
      location: event.location,
      eventDate: getLocalDateTime(event.eventDate),
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Handle edit form input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update event
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!editForm.eventType) {
      toast.error("Please select an event type!");
      return;
    }

    const selectedDate = new Date(editForm.eventDate);

    if (
      !editForm.eventDate ||
      isNaN(selectedDate.getTime()) ||
      selectedDate <= new Date()
    ) {
      toast.error("Please select a valid future event date!");
      return;
    }

    try {
      setIsUpdating(true);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/events/${editingId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...editForm,
            eventDate: selectedDate.toISOString(),
            creatorEmail: user.email,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update event!");
      }

      setEvents((prev) =>
        prev.map((event) =>
          event._id === editingId
            ? {
                ...event,
                ...editForm,
                eventDate: selectedDate.toISOString(),
              }
            : event,
        ),
      );

      setEditingId(null);
      toast.success("Event updated successfully!");
    } catch (error) {
      console.error("Update Event Error:", error);
      toast.error(error.message || "Unable to update event!");
    } finally {
      setIsUpdating(false);
    }
  };

  // Delete event
  const handleDelete = async (eventId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?",
    );

    if (!confirmed) return;

    try {
      setDeletingId(eventId);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/events/${eventId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            creatorEmail: user.email,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to delete event!");
      }

      setEvents((prev) => prev.filter((event) => event._id !== eventId));

      if (editingId === eventId) {
        setEditingId(null);
      }

      toast.success("Event deleted successfully!");
    } catch (error) {
      console.error("Delete Event Error:", error);
      toast.error(error.message || "Unable to delete event!");
    } finally {
      setDeletingId(null);
    }
  };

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
            <ClipboardList size={27} />
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Manage Your{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Events
            </span>
          </h1>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            View, update and manage the events you have created.
          </p>
        </div>

        {/* Edit Form */}
        {editingId && (
          <div className="mb-12 rounded-3xl border border-purple-100 bg-white p-6 shadow-xl shadow-purple-100/40 sm:p-9">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Update Event
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Make changes to your event information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setEditingId(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close edit form"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Event Title
                </label>
                <input
                  name="title"
                  value={editForm.title}
                  onChange={handleChange}
                  required
                  maxLength={100}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Event Type
                </label>
                <select
                  name="eventType"
                  value={editForm.eventType}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                >
                  {eventTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Description
                </label>
                <textarea
                  name="description"
                  value={editForm.description}
                  onChange={handleChange}
                  rows={4}
                  required
                  maxLength={2000}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Thumbnail URL
                </label>
                <input
                  name="thumbnail"
                  type="url"
                  value={editForm.thumbnail}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Location
                </label>
                <input
                  name="location"
                  value={editForm.location}
                  onChange={handleChange}
                  required
                  maxLength={200}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Event Date & Time
                </label>
                <input
                  type="datetime-local"
                  name="eventDate"
                  value={editForm.eventDate}
                  onChange={handleChange}
                  min={getLocalDateTime(new Date())}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div className="flex flex-wrap gap-3 sm:col-span-2">
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-100 disabled:opacity-60"
                >
                  <Save size={17} />
                  {isUpdating ? "Updating..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="rounded-xl border border-slate-200 px-6 py-3.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Events List */}
        {events.length === 0 ? (
          <div className="rounded-3xl border border-slate-100 bg-white px-5 py-16 text-center">
            <CalendarDays size={45} className="mx-auto text-purple-400" />

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              You Haven't Created Any Events
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Create your first community event to see it here.
            </p>

            <a
              href="/create-event"
              className="mt-6 inline-block rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-bold text-white"
            >
              Create an Event
            </a>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event._id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-lg hover:shadow-purple-100/50"
              >
                <div className="relative h-52 overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100">
                  {event.thumbnail && (
                    <img
                      src={event.thumbnail}
                      alt={event.title}
                      className="h-full w-full object-cover"
                    />
                  )}

                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-purple-700 shadow-sm">
                    {event.eventType}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="line-clamp-2 text-lg font-bold text-slate-900">
                    {event.title}
                  </h2>

                  <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={16} className="shrink-0 text-purple-500" />
                    {event.location}
                  </p>

                  <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                    <CalendarDays
                      size={16}
                      className="shrink-0 text-blue-500"
                    />
                    {new Date(event.eventDate).toLocaleString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>

                  <div className="mt-auto flex gap-3 pt-7">
                    <button
                      type="button"
                      onClick={() => handleEdit(event)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-50 px-3 py-3 text-sm font-bold text-blue-600 transition hover:bg-blue-100"
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(event._id)}
                      disabled={deletingId === event._id}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 px-3 py-3 text-sm font-bold text-red-500 transition hover:bg-red-100 disabled:opacity-50"
                    >
                      <Trash2 size={16} />
                      {deletingId === event._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default ManageEventsPage;
