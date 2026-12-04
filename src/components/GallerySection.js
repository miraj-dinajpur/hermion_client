const galleryImages = [
  {
    title: "Community Cleanup",
    category: "Clean Environment",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800",
  },
  {
    title: "Tree Plantation",
    category: "Green Future",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800",
  },
  {
    title: "Donation Drive",
    category: "Helping People",
    image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800",
  },
  {
    title: "Community Support",
    category: "Together We Care",
    image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800",
  },
  {
    title: "Social Activities",
    category: "Building Connections",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800",
  },
  {
    title: "Awareness Campaign",
    category: "Creating Awareness",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800",
  },
];

const GallerySection = () => {
  return (
    <section className="bg-white px-4 py-16 transition-colors duration-300 dark:bg-slate-950 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Our Activities
          </p>

          <h2 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            Moments of{" "}
            <span className="text-purple-600 dark:text-purple-400">Impact</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-slate-300">
            A glimpse of the activities and initiatives that bring communities
            together and create positive change.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((item) => (
            <div
              key={item.title}
              className="group overflow-hidden rounded-2xl bg-gray-100 shadow-sm transition duration-300 dark:bg-slate-800"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 p-5 text-white">
                  <p className="mb-1 text-sm font-medium text-blue-200">
                    {item.category}
                  </p>

                  <h3 className="text-xl font-bold">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
