import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  Sparkles,
  HeartHandshake,
} from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#f8faff] dark:bg-[#0f172a]">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl dark:bg-blue-600/10" />

      <div className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-purple-200/40 blur-3xl dark:bg-purple-600/10" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:grid-cols-2 md:py-28 lg:px-8">
        {/* Left Content */}
        <div>
          {/* Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-4 py-2 shadow-sm dark:border-purple-500/20 dark:bg-slate-800">
            <Sparkles
              size={15}
              className="text-purple-600 dark:text-purple-400"
            />

            <span className="text-xs font-semibold text-purple-700 dark:text-purple-300">
              Together for a Better Tomorrow
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Small Actions.
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Big Impact.
            </span>
            <br />
            Better Communities.
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300 md:text-lg">
            Discover meaningful community events, connect with passionate people
            and turn your good intentions into real-world impact. Every action
            matters.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/events"
              className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:shadow-purple-950/40"
            >
              Explore Events
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/create-event"
              className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-purple-300 hover:text-purple-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-purple-500 dark:hover:text-purple-400"
            >
              Create an event
            </Link>
          </div>

          {/* Trust Information */}
          <div className="mt-12 flex flex-wrap items-center gap-7">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                <Users size={20} />
              </div>

              <div>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  Community
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Driven
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-950 dark:text-purple-400">
                <HeartHandshake size={20} />
              </div>

              <div>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  Positive
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Impact
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative mx-auto w-full max-w-lg">
          {/* Main Gradient Background */}
          <div className="absolute inset-8 rounded-[3rem] bg-gradient-to-br from-blue-500 to-purple-600 opacity-20 blur-2xl" />

          <div className="relative rounded-[2rem] border border-white bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-5 shadow-2xl shadow-indigo-200 dark:border-white/10 dark:shadow-indigo-950/40 sm:p-8">
            {/* Top Text */}
            <div className="flex items-center justify-between text-white">
              <div>
                <p className="text-sm font-medium text-blue-100">
                  Make a difference
                </p>

                <h2 className="mt-1 text-2xl font-bold">Get Involved!</h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
                <HeartHandshake size={27} />
              </div>
            </div>

            {/* Illustration Area */}
            <div className="relative mt-8 flex h-64 items-center justify-center overflow-hidden rounded-2xl bg-white/10">
              <div className="absolute h-48 w-48 rounded-full border border-white/20" />

              <div className="absolute h-36 w-36 rounded-full border border-white/30" />

              <div className="relative flex h-28 w-28 rotate-[-8deg] items-center justify-center rounded-3xl bg-white text-purple-600 shadow-xl">
                <HeartHandshake size={60} strokeWidth={1.5} />
              </div>

              <div className="absolute left-5 top-7 flex h-12 w-12 rotate-12 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-lg">
                <Users size={23} />
              </div>

              <div className="absolute bottom-7 right-7 flex h-12 w-12 rotate-12 items-center justify-center rounded-2xl bg-white text-purple-600 shadow-lg">
                <Sparkles size={23} />
              </div>
            </div>

            {/* Bottom Event Preview */}
            <div className="mt-6 rounded-2xl bg-white p-5 shadow-lg dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600 dark:bg-blue-950 dark:text-blue-300">
                  COMMUNITY EVENT
                </span>

                <span className="text-xs font-semibold text-green-600 dark:text-green-400">
                  Join the movement
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                Together, We Can Make Change
              </h3>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CalendarDays
                    size={15}
                    className="text-blue-600 dark:text-blue-400"
                  />
                  Community Activities
                </span>

                <span className="flex items-center gap-1.5">
                  <MapPin
                    size={15}
                    className="text-purple-600 dark:text-purple-400"
                  />
                  Everywhere
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
