export default function TrustSection() {
  const items = [
    {
      icon: "🏥",
      name: "MOH",
      label: "Sri Lanka",
    },
    {
      icon: "🩺",
      name: "SLMC",
      label: "Medical Council",
    },
    {
      icon: "🎗",
      name: "APEKSHA",
      label: "Cancer Institute",
    },
    {
      icon: "👶",
      name: "LRH",
      label: "Children's Hospital",
    },
    {
      icon: "🏨",
      name: "GEN_HOSP",
      label: "National Hospital",
    },
  ];

  return (
    <section className="bg-[#f2f4f6] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-[#6ffbbe] px-5 py-2 text-xs font-bold uppercase tracking-wide text-[#002113] sm:px-6 sm:text-sm">
          <span className="text-lg text-black">🛡</span>
          AUTHENTICATED CLINICAL NETWORK
        </div>

        {/* Heading */}
        <h2 className="mb-4 text-3xl font-extrabold leading-tight text-[#004e61] sm:text-4xl">
          Trusted by Leading Medical Institutions
        </h2>

    

        {/* Description */}
        <p className="mx-auto mb-14 max-w-2xl text-sm leading-relaxed text-[#3e4948] sm:text-base">
          Every fundraiser on MediFund.lk is verified by the Ministry of Health
          and the Sri Lanka Medical Council for complete transparency and trust.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:gap-6">
          {items.map((item) => (
            <div
              key={item.name}
              className="group rounded-3xl bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:bg-[#004e61] hover:shadow-xl"
            >
              {/* Icon */}
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eef8fc] transition-all duration-300 group-hover:bg-[#006780]">
                <span className="text-3xl grayscale transition-all duration-300 group-hover:text-white">
                  {item.icon}
                </span>
              </div>

              {/* Name */}
              <h3 className="text-base font-extrabold text-[#004e61] transition-colors duration-300 group-hover:text-white sm:text-lg">
                {item.name}
              </h3>

              {/* Label */}
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#6e7979] transition-colors duration-300 group-hover:text-[#c8f4ff]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
