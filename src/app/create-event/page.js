"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import {
  CalendarPlus,
  Image,
  MapPin,
  CalendarDays,
  FileText,
  Type,
  ArrowRight,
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

// Get local date and time for the minimum date input
const getCurrentDateTime = () => {
  const now = new Date();
  const localTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000);

  return localTime.toISOString().slice(0, 16);
};

const CreateEventPage = () => {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    eventType: "",
    thumbnail: "",
    location: "",
    eventDate: "",
  });

  const [minDateTime, setMinDateTime] = useState("");

  const user = session?.user;

  // Set minimum event date
  useEffect(() => {
    setMinDateTime(getCurrentDateTime());
  }, []);

  // Protect this page
  useEffect(() => {
    if (!isPending && !user) {
      toast.error("Please sign in to create an event!");
      router.replace("/signin");
    }
  }, [isPending, user, router]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Create Event
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.email) {
      toast.error("Please sign in first!");
      router.replace("/signin");
      return;
    }

    if (!formData.eventType) {
      toast.error("Please select an event type!");
      return;
    }

    if (new Date(formData.eventDate) <= new Date()) {
      toast.error("Event date must be in the future!");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/events`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            eventDate: new Date(formData.eventDate).toISOString(),
            creatorEmail: user.email,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        toast.error(data.message || "Failed to create event!");
        return;
      }

      toast.success("Event created successfully!");

      router.push("/events");
      router.refresh();
    } catch (error) {
      console.error("Create Event Error:", error);
      toast.error("Something went wrong. Please try again!");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Session loading
  if (isPending || !minDateTime) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#f8faff] dark:bg-slate-950">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600 dark:border-slate-700 dark:border-t-purple-400" />
      </main>
    );
  }

  // Avoid showing protected content while redirecting
  if (!user) {
    return null;
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-purple-500 dark:focus:bg-slate-800 dark:focus:ring-purple-950";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200";

  return (
    <main className="min-h-screen bg-[#f8faff] px-5 py-14 transition-colors duration-300 dark:bg-slate-950">
      <div className="mx-auto max-w-4xl">
        {/* Heading */}
        <div className="mb-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-200 dark:shadow-purple-950/40">
            <CalendarPlus size={27} />
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            Create an{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Event
            </span>
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400">
            Bring your community together by organizing meaningful social
            development activities.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-blue-100/40 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Event Title */}
            <div>
              <label htmlFor="title" className={labelClass}>
                Event Title
              </label>

              <div className="relative">
                <Type
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="title"
                  name="title"
                  type="text"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter your event title"
                  required
                  maxLength={100}
                  className={`${inputClass} pl-11 pr-4`}
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className={labelClass}>
                Event Description
              </label>

              <div className="relative">
                <FileText
                  size={18}
                  className="absolute left-4 top-4 text-slate-400"
                />

                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your event and its purpose..."
                  rows={5}
                  required
                  maxLength={2000}
                  className={`${inputClass} resize-none pl-11 pr-4`}
                />
              </div>
            </div>

            {/* Event Type and Location */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="eventType" className={labelClass}>
                  Event Type
                </label>

                <select
                  id="eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="" disabled>
                    Select event type
                  </option>

                  {eventTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="location" className={labelClass}>
                  Event Location
                </label>

                <div className="relative">
                  <MapPin
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="location"
                    name="location"
                    type="text"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Uttara, Dhaka"
                    required
                    maxLength={200}
                    className={`${inputClass} pl-11 pr-4`}
                  />
                </div>
              </div>
            </div>

            {/* Thumbnail URL */}
            <div>
              <label htmlFor="thumbnail" className={labelClass}>
                Thumbnail Image URL
              </label>

              <div className="relative">
                <Image
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="thumbnail"
                  name="thumbnail"
                  type="url"
                  value={formData.thumbnail}
                  onChange={handleChange}
                  placeholder="https://example.com/event-image.jpg"
                  required
                  className={`${inputClass} pl-11 pr-4`}
                />
              </div>
            </div>

            {/* Event Date */}
            <div>
              <label htmlFor="eventDate" className={labelClass}>
                Event Date & Time
              </label>

              <div className="relative">
                <CalendarDays
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="eventDate"
                  name="eventDate"
                  type="datetime-local"
                  value={formData.eventDate}
                  onChange={handleChange}
                  min={minDateTime}
                  required
                  className={`${inputClass} pl-11 pr-4`}
                />
              </div>

              <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
                Please select a future date and time.
              </p>
            </div>

            {/* Creator Email */}
            <div>
              <label className={labelClass}>Event Organizer</label>

              <input
                type="email"
                value={user.email}
                readOnly
                className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-4 py-3.5 text-sm text-slate-500 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
              />

              <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
                Your signed-in email will be saved as the event creator.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-purple-100 transition hover:-translate-y-0.5 hover:shadow-xl dark:shadow-purple-950/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Creating Event..." : "Create Event"}

              {!isSubmitting && (
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              )}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default CreateEventPage;
