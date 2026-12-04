import { ArrowRight, Mail, Sparkles } from "lucide-react";

const NewsletterSection = () => {
  return (
    <section className="bg-[#f8faff] px-4 py-20 transition-colors duration-300 dark:bg-[#0f172a] md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#172554] via-[#3730a3] to-[#6d28d9] px-6 py-12 shadow-xl dark:shadow-purple-950/30 md:px-12 md:py-16 lg:px-16">
          {/* Decorative Background */}
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-purple-400/20 blur-3xl" />

          <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            {/* Left Content */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-purple-100">
                <Sparkles size={16} />
                Stay Inspired. Stay Connected.
              </div>

              <h2 className="max-w-xl text-3xl font-bold leading-tight text-white md:text-5xl">
                Be the First to Know About
                <span className="block text-purple-300">What's Happening!</span>
              </h2>

              <p className="mt-5 max-w-lg text-base leading-7 text-blue-100 md:text-lg">
                Get updates about upcoming community events, inspiring
                initiatives, and opportunities to make a positive impact.
              </p>
            </div>

            {/* Right Subscription Card */}
            <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl md:p-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-lg">
                <Mail size={28} />
              </div>

              <h3 className="text-2xl font-bold text-white">
                Join Our Community
              </h3>

              <p className="mt-2 text-sm leading-6 text-blue-100">
                Subscribe to our newsletter and stay connected with everything
                happening at ImpactHub.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-purple-300 dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-400 dark:focus:ring-purple-400"
                />

                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-indigo-700 shadow-md transition hover:bg-purple-50"
                >
                  Subscribe
                  <ArrowRight size={18} />
                </button>
              </div>

              <p className="mt-4 text-xs text-blue-100">
                Stay connected with the change happening around you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
