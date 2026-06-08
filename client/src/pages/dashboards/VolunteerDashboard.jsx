import { Link } from "react-router-dom";
import {
  FiActivity,
  FiArrowRight,
  FiDownload,
  FiHeart,
  FiPrinter,
  FiShare2,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";
import { LuBadgeCheck, LuQrCode, LuShieldCheck } from "react-icons/lu";

export default function VolunteerDashboard() {
  const assignedCampaigns = [
    {
      id: 1,
      name: "Arjun Ratnayake",
      condition: "Post-Operative Cardiac Rehabilitation",
      raised: 450000,
      goal: 700000,
      percent: 65,
      image:
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500",
    },
    {
      id: 2,
      name: "Kamala Perera",
      condition: "Acute Renal Failure Support",
      raised: 880000,
      goal: 1000000,
      percent: 88,
      image:
        "https://images.unsplash.com/photo-1584515933487-779824d29309?w=500",
    },
  ];

  const offlineDonations = [
    {
      status: "Confirmed",
      amount: "LKR 12,500",
      time: "2h ago",
      note: "Cash collection from Community Center Event A.",
    },
    {
      status: "Pending Sync",
      amount: "LKR 5,000",
      time: "5h ago",
      note: "Pledge received during door-to-door outreach.",
    },
    {
      status: "Confirmed",
      amount: "LKR 50,000",
      time: "Yesterday",
      note: "Corporate grant via offline QR presentation.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f9fb] px-4 py-8 text-[#191c1e] md:px-8 lg:px-12">
      <section className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#004e61] to-[#006780] p-8 text-white shadow-xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-[#d7f8ec]">
                <LuShieldCheck />
                Volunteer Dashboard
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">
                Welcome back, Nimaya
              </h1>

              <p className="mt-3 max-w-2xl text-[#d7f8ec]">
                Track QR donations, manage assigned medical campaigns, and help
                verified patients reach more supporters.
              </p>
            </div>

            <Link
              to="/dashboard"
              className="flex items-center gap-4 rounded-2xl bg-white/10 px-5 py-4 backdrop-blur transition hover:bg-white/20"
            >
              <div className="text-right">
                <p className="text-xs font-bold uppercase tracking-widest text-[#d7f8ec]">
                  Impact Tier
                </p>
                <p className="font-bold text-white">Silver Guardian</p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-xl font-extrabold text-[#004e61]">
                N
              </div>
            </Link>
          </div>
        </header>

        {/* Stats */}
        <div className="mb-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[1.5rem] bg-white p-6 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d7f8ec] text-[#006c49]">
              <LuQrCode size={24} />
            </div>
            <p className="text-sm font-medium text-[#6e7979]">
              QR Generated Funds
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#004e61]">
              LKR 842k
            </h2>
          </div>

          <div className="rounded-[1.5rem] bg-white p-6 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d7f8ec] text-[#006c49]">
              <FiUsers size={24} />
            </div>
            <p className="text-sm font-medium text-[#6e7979]">
              Assigned Patients
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#004e61]">
              {assignedCampaigns.length}
            </h2>
          </div>

          <div className="rounded-[1.5rem] bg-white p-6 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d7f8ec] text-[#006c49]">
              <FiTrendingUp size={24} />
            </div>
            <p className="text-sm font-medium text-[#6e7979]">Weekly Growth</p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#004e61]">
              +12.4%
            </h2>
          </div>

          <div className="rounded-[1.5rem] bg-white p-6 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d7f8ec] text-[#006c49]">
              <FiHeart size={24} />
            </div>
            <p className="text-sm font-medium text-[#6e7979]">
              Community Reach
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#004e61]">
              1.8k
            </h2>
          </div>
        </div>

        {/* Tools */}
        <section className="mb-8 rounded-[2rem] bg-white p-8 shadow-sm">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-extrabold text-[#004e61]">
                Campaign Tools
              </h2>
              <p className="mt-2 text-[#6e7979]">
                Generate and share campaign materials for offline fundraising.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button className="flex items-center justify-center gap-2 rounded-xl bg-[#004e61] px-5 py-3 font-bold text-white transition hover:bg-[#006780]">
                <FiDownload />
                Generate Poster
              </button>

              <button className="flex items-center justify-center gap-2 rounded-xl border border-[#bec9c8] px-5 py-3 font-bold text-[#004e61] transition hover:bg-[#f2f4f6]">
                <FiPrinter />
                Print QR Sheets
              </button>

              <button className="flex items-center justify-center gap-2 rounded-xl border border-[#bec9c8] px-5 py-3 font-bold text-[#004e61] transition hover:bg-[#f2f4f6]">
                <FiShare2 />
                Share Link
              </button>
            </div>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Assigned Campaigns */}
          <section className="lg:col-span-2">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-[#004e61]">
                Assigned Campaigns
              </h2>

              <Link
                to="/campaigns"
                className="flex items-center gap-1 font-bold text-[#006c49] hover:underline"
              >
                View All <FiArrowRight />
              </Link>
            </div>

            <div className="space-y-5">
              {assignedCampaigns.map((campaign) => (
                <article
                  key={campaign.id}
                  className="rounded-[2rem] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex flex-col gap-5 md:flex-row">
                    <img
                      src={campaign.image}
                      alt={campaign.name}
                      className="h-48 w-full rounded-[1.5rem] object-cover md:h-32 md:w-36"
                    />

                    <div className="flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-extrabold text-[#191c1e]">
                          {campaign.name}
                        </h3>

                        <span className="inline-flex items-center gap-1 rounded-full bg-[#d7f8ec] px-3 py-1 text-xs font-bold text-[#006c49]">
                          <LuBadgeCheck />
                          Verified
                        </span>
                      </div>

                      <p className="mb-4 text-[#6e7979]">
                        {campaign.condition}
                      </p>

                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#e6e8ea]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#006c49] to-[#4edea3]"
                          style={{ width: `${campaign.percent}%` }}
                        />
                      </div>

                      <div className="mt-2 flex justify-between text-xs font-bold">
                        <span className="text-[#6e7979]">
                          LKR {campaign.raised.toLocaleString()} /{" "}
                          {campaign.goal.toLocaleString()}
                        </span>
                        <span className="text-[#006c49]">
                          {campaign.percent}% Raised
                        </span>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-3">
                        <button className="rounded-xl bg-[#004e61] px-4 py-2 text-sm font-bold text-white hover:bg-[#006780]">
                          View QR
                        </button>

                        <button className="rounded-xl border border-[#bec9c8] px-4 py-2 text-sm font-bold text-[#004e61] hover:bg-[#f2f4f6]">
                          Download Poster
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Offline Donations */}
          <section>
            <h2 className="mb-5 text-2xl font-extrabold text-[#004e61]">
              Offline Donation Activity
            </h2>

            <div className="rounded-[2rem] bg-white p-6 shadow-sm">
              <div className="relative space-y-7">
                <div className="absolute bottom-2 left-4 top-2 w-0.5 bg-[#bec9c8]/50" />

                {offlineDonations.map((item, index) => (
                  <div key={index} className="relative pl-11">
                    <div className="absolute left-2 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#006c49] ring-4 ring-[#d7f8ec]" />

                    <div className="mb-1 flex justify-between gap-3">
                      <span className="text-xs font-extrabold uppercase text-[#006c49]">
                        {item.status}
                      </span>

                      <span className="text-xs font-bold text-[#6e7979]">
                        {item.time}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-[#191c1e]">
                      {item.amount}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-[#6e7979]">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}