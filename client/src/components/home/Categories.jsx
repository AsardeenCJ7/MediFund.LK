const categories = [
  {
    icon: "https://img.icons8.com/ios-filled/100/004e61/cancer-ribbon.png",
    title: "Cancer",
  },
  {
    icon: "https://img.icons8.com/ios-filled/100/004e61/kidney.png",
    title: "Kidney",
  },
  {
    icon: "https://img.icons8.com/ios-filled/100/004e61/surgery.png",
    title: "Surgery",
  },
  {
    icon: "https://img.icons8.com/ios-filled/100/004e61/baby.png",
    title: "Child Health",
  },
];

export default function Categories() {
  return (
    <section className="bg-[#f2f4f6] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-5 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <div>
            <h2 className="mb-2 text-3xl font-extrabold text-[#004e61] sm:text-4xl">
              Fundraising Categories
            </h2>

            <p className="text-sm text-[#3e4948] sm:text-base">
              Find a medical cause that speaks to your heart
            </p>
          </div>

          <a
            href="#"
            className="mx-auto inline-flex items-center gap-2 rounded-full px-4 py-2 font-bold text-[#004e61] transition hover:bg-white hover:text-[#006780] md:mx-0"
          >
            View All Categories
            <span className="text-lg">→</span>
          </a>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-4 lg:gap-8">
          {categories.map((item) => (
            <div
              key={item.title}
              className="group cursor-pointer rounded-3xl bg-white p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:bg-[#004e61] hover:shadow-xl sm:p-8"
            >
              {/* Icon */}
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#eef8fc] transition-all duration-300 group-hover:bg-[#006780]">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="h-10 w-10 object-contain transition duration-300 group-hover:brightness-0 group-hover:invert"
                />
              </div>

              {/* Title */}
              <h3 className="text-base font-bold text-[#004e61] transition-colors duration-300 group-hover:text-white sm:text-xl">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
