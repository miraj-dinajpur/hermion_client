import { CalendarDays, HeartHandshake, Users, Sparkles } from "lucide-react";

const features = [
  {
    icon: CalendarDays,
    title: "Discover Events",
    description:
      "Explore upcoming community events and find meaningful activities that match your interests.",
    color: "blue",
  },
  {
    icon: HeartHandshake,
    title: "Make an Impact",
    description:
      "Participate in meaningful initiatives and contribute to positive changes in your community.",
    color: "purple",
  },
  {
    icon: Users,
    title: "Build Connections",
    description:
      "Meet like-minded people, work together and build stronger community relationships.",
    color: "indigo",
  },
  {
    icon: Sparkles,
    title: "Create Opportunities",
    description:
      "Organize your own events and inspire others to take part in something meaningful.",
    color: "pink",
  },
];

const FeaturesSection = () => {
  return (
    <section
      id="about"
      className="bg-white dark:bg-[#0f172a] px-5 py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-purple-50 px-4 py-2 text-xs font-bold tracking-wide text-purple-600">
            WHY CHOOSE IMPACTHUB
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Make an Impact
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-500">
            From discovering meaningful events to organizing community
            initiatives, we make it easier to turn good intentions into real
            actions.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="group rounded-2xl border dark:bg-[#0f172a] border-slate-100 bg-[#FAFBFF] p-7 transition duration-300 hover:-translate-y-2 hover:border-purple-200 hover:bg-white dark:hover:bg-gray-600 dark:hover:shadow-xl dark:hover:shadow-purple-100/60"
              >
                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 text-purple-600 transition duration-300 group-hover:from-blue-600 group-hover:to-purple-600 group-hover:text-white">
                  <Icon size={26} />
                </div>

                {/* Title */}
                <h3 className="mt-7 text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>

                {/* Bottom Decoration */}
                <div className="mt-6 h-1 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-20" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
