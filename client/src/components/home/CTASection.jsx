import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-[#006780]">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBy83tmj1PCSH8KO6DFv5SpTOhzj9X-MOCdvP2OPsSnkALhLQXek-0XuwiJoEymKGnjuyQ937ZGhNh_g8mcPkS_1jACoown63ywyVuRRs7RpNkCQZ1VrawQbQIAlLxrFeaup-t5ga0AZi9t_N35TesQIgkXVIUuDc1iK-4p6nIONGLewgzYVSLCjW07nclrQPrYpvhARq1nKNxlGQY-1FHuYMGFXBP8ERs4sTMixQLxCt-WG_NiTOhDarHadeyFCgvxreqJQxiFBYQi')",
          }}
        />
      </div>

      {/* Content */}
      <div className="mx-auto max-w-4xl text-center text-white">
        <h2 className="mb-8 text-4xl font-extrabold leading-tight md:text-6xl">
          Be the Miracle Someone is Praying For Today.
        </h2>

        <p className="mb-12 text-lg leading-relaxed text-[#9be3ff] opacity-90 md:text-xl">
          Start your own campaign or help fund an existing medical journey.
          Transparency and compassion in every transaction.
        </p>

        {/* Buttons */}
        <div className="flex flex-col justify-center gap-5 sm:flex-row">
          {/* Donate */}
          <Link
            to="/campaigns"
            className="rounded-2xl bg-[#6cf8bb] px-10 py-5 text-lg font-bold text-[#00714d] shadow-xl transition-all hover:scale-105 active:scale-95"
          >
            Donate Now
          </Link>

          {/* Start Campaign */}
          <Link
            to="/start-campaign"
            className="rounded-2xl border-2 border-[#b7eaff]/30 bg-[#004e61] px-10 py-5 text-lg font-bold text-white shadow-xl transition-all hover:scale-105 active:scale-95"
          >
            Start a Campaign
          </Link>
        </div>
      </div>
    </section>
  );
}
