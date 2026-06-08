import { Link } from "react-router-dom";
import founderImage from "../assets/images/asardeen.png";

export default function AboutUs() {
  const features = [
    [
      "✓",
      "Verified Campaigns",
      "Every campaign goes through medical document verification.",
    ],
    [
      "◉",
      "Transparent Donations",
      "Donors can clearly see campaign progress and fund movement.",
    ],
    [
      "▣",
      "QR-Based Fundraising",
      "Easy scan-and-donate support for urgent medical cases.",
    ],
    [
      "●",
      "Community Support",
      "Volunteers and supporters help amplify every patient story.",
    ],
    [
      "🔒",
      "Secure Payments",
      "Safe handling of donations, data, and verification details.",
    ],
    [
      "↻",
      "Real-Time Updates",
      "Patients and donors receive clear campaign progress updates.",
    ],
  ];

  const stats = [
    ["1.2k+", "Patients Supported"],
    ["850+", "Campaigns Created"],
    ["25k+", "Verified Donations"],
    ["500+", "Volunteers Connected"],
  ];

  const process = [
    ["1", "Submission", "Patient submits medical request and proof."],
    ["2", "Verification", "Medical documents are carefully reviewed."],
    ["3", "Activation", "Campaign goes live on MediFund.lk."],
    ["4", "Fundraising", "Donations are collected securely."],
    ["5", "Disbursement", "Funds are sent to verified accounts."],
    ["6", "Support", "Recovery updates are shared with donors."],
  ];

  return (
    <main className="bg-[#f7f9fb] text-[#191c1e]">
      {/* Hero */}
      <section className="overflow-hidden bg-gradient-to-br from-[#f7f9fb] to-[#e8f5f1] px-4 pb-20 pt-32 sm:px-6 sm:pt-36 lg:px-8 lg:pb-28 lg:pt-40">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#006c49]/20 bg-[#6cf8bb]/30 px-4 py-2 text-sm font-semibold text-[#00714d]">
              <span className="text-black">✓</span>
              Sri Lanka&apos;s Trusted Platform
            </div>

            <h1 className="mb-6 text-4xl font-extrabold leading-tight text-[#004e61] sm:text-5xl md:text-6xl">
              About <span className="text-[#006780]">MediFund.lk</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#3e4948] sm:text-lg">
              A trusted medical fundraising platform dedicated to bridging the
              gap between life-saving healthcare and those in urgent need. We
              provide a sanctuary of hope and transparency for every patient in
              Sri Lanka.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -left-10 -top-10 h-52 w-52 rounded-full bg-[#6cf8bb]/30 blur-3xl" />

            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8BmsMU3C0iMHoRy4tSjE_OXkPzMEPoFo2TUMr0r_JY_8hWr1UJqFY6fqvlH-HgR6Z39fQTDWMgfDh-lqd2REmfezuPg33OiZ5YKjWeAaesNg5ve1vEWHQ1eUWAe8TghQVljexEKPzaR24ec_4DwqytBd_nSkcdwpHzNhVhLz41JjQYhv2vikBGBBxIdPizvH1SZLDEba5H9aOUZa_r4vQo_tTUyliJid2OnJ6glD8-MU8XNW4GwBdYEBAWkjNiCSFCUyqwEC2JM5m"
              alt="About MediFund"
              className="relative z-10 h-[240px] w-full rounded-3xl object-cover object-center shadow-2xl sm:h-[320px] lg:h-[380px]"
            />
          </div>
        </div>
      </section>

      {/* Mission Vision */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:gap-10">
          <div className="rounded-3xl bg-[#f2f4f6] p-7 sm:p-10">
            <h2 className="mb-4 text-3xl font-extrabold text-[#004e61]">
              Our Mission
            </h2>
            <p className="leading-relaxed text-[#3e4948]">
              To empower patients across Sri Lanka by providing a seamless,
              transparent, and high-impact digital fundraising ecosystem.
            </p>
          </div>

          <div className="rounded-3xl border border-[#6cf8bb]/30 bg-[#6cf8bb]/10 p-7 sm:p-10">
            <h2 className="mb-4 text-3xl font-extrabold text-[#006c49]">
              Our Vision
            </h2>
            <p className="leading-relaxed text-[#3e4948]">
              To build Sri Lanka&apos;s most trusted healthcare crowdfunding
              network where community support and technology unite.
            </p>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="bg-[#f2f4f6] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-[#004e61] sm:text-4xl">
              Why MediFund.lk?
            </h2>
            <p className="text-[#3e4948]">
              We prioritize trust, speed, and transparency in every donation.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([icon, title, desc]) => (
              <div
                key={title}
                className="rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-5 text-3xl text-[#004e61]">{icon}</div>

                <h3 className="mb-3 text-xl font-bold text-[#004e61]">
                  {title}
                </h3>

                <p className="text-sm leading-relaxed text-[#3e4948]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* Founder Image */}
            <div className="bg-[#f2f4f6] p-4 sm:p-6 lg:col-span-2 lg:p-0">
              <div className="mx-auto overflow-hidden rounded-3xl lg:h-full lg:rounded-none">
                <img
                  src={founderImage}
                  alt="M.A. Asardeen"
                  className="h-[260px] w-full object-cover object-top sm:h-[300px] lg:h-full"
                />
              </div>
            </div>

            {/* Founder Content */}
            <div className="space-y-5 p-6 sm:p-8 lg:col-span-3 lg:p-12">
              <div className="text-center lg:text-left">
                <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-[#006c49]">
                  Our Founder
                </span>

                <h2 className="text-3xl font-extrabold text-[#004e61] sm:text-4xl">
                  M.A. Asardeen
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#3e4948] sm:text-base">
                  CEO – Inxcode (PVT) LTD | Software Engineer
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  "Reg. Manager – DP Education",
                  "Gen. Manager – MPCS",
                  "Social Activist",
                  "Medical Tech Builder",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-[#f2f4f6] p-4 text-center text-sm font-semibold text-[#3e4948] lg:text-left"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <blockquote className="rounded-3xl bg-[#f7f9fb] p-5 text-center text-base font-semibold italic leading-relaxed text-[#004e61] sm:text-lg lg:text-left">
                “Technology is most powerful when it is used to heal. By
                combining community spirit with digital transparency, we are
                creating a sanctuary for people in their most vulnerable
                moments.”
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="bg-[#004e61] px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label}>
              <div className="text-4xl font-extrabold text-[#9be3ff] sm:text-5xl">
                {value}
              </div>

              <div className="mt-2 text-xs font-bold uppercase tracking-widest text-white/80">
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-extrabold text-[#004e61] sm:text-4xl">
            Transparent Journey to Healing
          </h2>

          <p className="text-[#3e4948]">
            A 6-step process ensuring every rupee makes a difference.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {process.map(([number, title, desc]) => (
            <div key={number} className="rounded-3xl bg-white p-5 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#6cf8bb] font-bold text-black">
                {number}
              </div>

              <h4 className="mb-2 font-bold text-[#004e61]">{title}</h4>

              <p className="text-sm leading-relaxed text-[#3e4948]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Community */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-[#bec9c8]/30 bg-[#f2f4f6] p-8 text-center sm:p-12 lg:p-16">
          <h2 className="mb-5 text-3xl font-extrabold text-[#004e61] sm:text-4xl">
            A Unified Ecosystem
          </h2>

          <p className="mx-auto max-w-3xl leading-relaxed text-[#3e4948]">
            MediFund.lk is a heartbeat shared by patients, hospitals, donors,
            NGOs, and volunteers. Every donor becomes part of a trusted
            ecosystem of care.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-4xl font-extrabold leading-tight text-[#004e61] sm:text-5xl">
            Together We Can Save Lives
          </h2>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/start-campaign"
              className="rounded-2xl bg-[#004e61] px-8 py-4 font-bold text-white shadow-lg transition hover:bg-[#006780]"
            >
              Start a Campaign
            </Link>

            <Link
              to="/campaigns"
              className="rounded-2xl bg-[#6cf8bb] px-8 py-4 font-bold text-[#00714d] transition hover:bg-[#4edea3]"
            >
              Explore Campaigns
            </Link>

            <Link
              to="/contact"
              className="rounded-2xl border-2 border-[#004e61] px-8 py-4 font-bold text-[#004e61] transition hover:bg-[#004e61] hover:text-white"
            >
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
