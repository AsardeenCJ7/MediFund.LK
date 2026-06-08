import { Search, ShieldCheck, Heart, Users } from "lucide-react";
import { useState } from "react";

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative overflow-hidden bg-white px-4 pb-20 pt-28 sm:px-6 md:px-8 md:pt-36">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#6cf8bb]/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#6cf8bb]/20 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Left Content */}
        <div className="z-10 text-center lg:text-left">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#6cf8bb] px-4 py-2 text-sm font-semibold uppercase tracking-wide text-[#00714d]">
            <Heart className="h-4 w-4" />
            Medical Crowdfunding
          </span>

          <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-[#004e61] sm:text-5xl md:text-6xl lg:text-7xl">
            Help Save Lives in Sri Lanka
          </h1>

          <p className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-[#3e4948] sm:text-lg md:text-xl lg:mx-0">
            Providing a transparent and empathetic platform for medical
            fundraisers. Join us in building a sanctuary of hope for those in
            urgent clinical need.
          </p>

          {/* Search Bar */}
          <div className="group relative mx-auto max-w-xl lg:mx-0">
            <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[#6e7979]">
              <Search className="h-5 w-5" />
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search patients, hospitals, or conditions..."
              className="w-full rounded-2xl border border-[#d8dfe0] bg-[#f7f9f9] py-4 pl-12 pr-32 text-base text-[#191c1e] shadow-sm transition-all duration-300 placeholder:text-[#9ca8a8] focus:border-[#004e61] focus:outline-none focus:ring-2 focus:ring-[#004e61]/20 md:py-5 md:text-lg"
            />

            <button
              type="button"
              className="absolute bottom-2 right-2 top-2 rounded-xl bg-[#004e61] px-5 font-semibold text-white transition-all duration-200 hover:bg-[#006780] hover:shadow-lg md:px-6"
            >
              Search
            </button>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:justify-start">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#6cf8bb]">
                <Users className="h-5 w-5 text-[#004e61]" />
              </div>

              <div>
                <p className="text-2xl font-bold text-[#191c1e]">2,500+</p>
                <p className="text-sm text-[#6e7979]">Lives Helped</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#6cf8bb]">
                <Heart className="h-5 w-5 text-[#004e61]" />
              </div>

              <div>
                <p className="text-2xl font-bold text-[#191c1e]">Rs. 45M+</p>
                <p className="text-sm text-[#6e7979]">Funds Raised</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl transition-transform duration-700 hover:rotate-0 lg:rotate-2 lg:rounded-[3rem]">
            <img
              className="h-full w-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuASCOMNtuJSaDmjsoQk3mz2uN344957FlhYR20epZ23puTnUtYA5PrtHL7blqsZ3MTDrqIsyKO_zf-krU8EBGVeKyCRMTCOPqqs_C5NF9G5jRGEXfLKYZQu9Px7UC6OtlGjvARNJ6Pms_pLLjXBq-ouXJzvBoq5q5hL72_zmjGqjV7QZb-NDI5F9auBTz-XiBqgyUJ52uePbmcUjXj0_mETxE8VzBIOM2Ojj3n65AmNBo702Xcd9NgG4Lx-LFhpAIYODTgZoX1Fao2S"
              alt="Doctor helping patient"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#004e61]/20 via-transparent to-transparent" />
          </div>

          {/* Floating Card */}
          <div className="mt-5 rounded-2xl border border-[#e4e7e7] bg-white/95 p-5 shadow-xl backdrop-blur-sm sm:absolute sm:-bottom-6 sm:left-1/2 sm:mt-0 sm:w-[290px] sm:-translate-x-1/2 lg:-left-8 lg:translate-x-0">
            <div className="mb-3 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#6cf8bb]">
                <ShieldCheck className="h-6 w-6 text-[#004e61]" />
              </div>

              <div>
                <p className="font-bold text-[#004e61]">Verified Platform</p>

                <p className="text-xs text-[#6e7979]">Authenticated by MOH</p>
              </div>
            </div>

            <p className="text-sm font-medium italic text-[#3e4948]">
              “Transparency is our primary cure.”
            </p>
          </div>

          {/* Floating Status */}
          <div className="absolute -right-4 top-8 hidden rounded-xl border border-[#e4e7e7] bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm md:block">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />

              <span className="text-sm font-medium text-[#191c1e]">
                156 active campaigns
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
