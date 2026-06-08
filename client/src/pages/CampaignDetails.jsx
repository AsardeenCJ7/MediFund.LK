import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { getApprovedCampaigns } from "../api/campaignApi";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&auto=format&fit=crop&q=60";

const URGENCY_CONFIG = {
  Emergency: { tag: "Emergency", color: "bg-red-600", textColor: "text-red-600", urgent: true },
  Urgent: { tag: "Urgent", color: "bg-orange-500", textColor: "text-orange-600", urgent: false },
  Normal: { tag: "Normal", color: "bg-[#004e61]", textColor: "text-[#004e61]", urgent: false },
};

function CampaignCard({ campaign }) {
  const urgency = campaign.medical?.urgency || "Normal";
  const config = URGENCY_CONFIG[urgency] || URGENCY_CONFIG.Normal;

  const title = campaign.fundraising?.title || "Medical Campaign";
  const patientName = campaign.patient?.fullName || "Anonymous Patient";
  const hospital = campaign.medical?.hospital || "N/A";
  const category = campaign.medical?.category || "General";
  const condition = campaign.medical?.condition || "";
  const target = campaign.fundraising?.targetAmount || 0;
  const collected = campaign.fundraising?.collectedAmount || 0;
  const progress = target > 0 ? Math.min(100, Math.round((collected / target) * 100)) : 0;

  const photoUrl =
    campaign.documents?.patientPhoto &&
    !campaign.documents.patientPhoto.startsWith("http")
      ? `http://localhost:5000${campaign.documents.patientPhoto}`
      : campaign.documents?.patientPhoto || FALLBACK_IMAGE;

  const deadline = campaign.fundraising?.deadline
    ? new Date(campaign.fundraising.deadline)
    : null;

  const daysLeft = deadline
    ? Math.max(0, Math.ceil((deadline - Date.now()) / (1000 * 60 * 60 * 24)))
    : null;

  const timeLabel =
    progress >= 100
      ? "Fully Funded 🎉"
      : daysLeft === 0
        ? "Last Day!"
        : daysLeft !== null
          ? `${daysLeft} days left`
          : "Ongoing";

  return (
    <div
      className={`group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
        config.urgent ? "border-2 border-red-100" : ""
      }`}
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={photoUrl}
          alt={title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = FALLBACK_IMAGE;
          }}
        />

        <div className="absolute left-4 top-4 flex flex-col gap-2">
          <span
            className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white ${config.color}`}
          >
            {urgency}
          </span>
          {config.urgent && (
            <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-red-600">
              Needs Immediate Support
            </span>
          )}
        </div>

        <div className="absolute bottom-4 left-4">
          <span className="rounded-full bg-[#6ffbbe] px-3 py-1.5 text-xs font-bold text-black shadow-sm">
            ✔ Verified
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-2 text-xs">
          <span className={`font-bold uppercase ${config.textColor}`}>
            {config.tag}
          </span>
          <span className="text-[#bec9c8]">•</span>
          <span className="font-medium text-[#3e4948]">{category}</span>
        </div>

        <h3 className="mb-1 text-lg font-extrabold text-[#004e61] leading-snug">
          {patientName}
        </h3>
        <p className="mb-1 text-sm font-medium text-[#191c1e]">{title}</p>
        {condition && (
          <p className="mb-4 text-xs italic text-[#6e7979]">{condition}</p>
        )}

        <p className="mb-6 text-sm text-[#6e7979]">📍 {hospital}</p>

        <div className="mt-auto space-y-4">
          <div>
            <div className="mb-2 flex justify-between text-sm font-semibold">
              <span className="text-[#004e61]">
                LKR {collected.toLocaleString()} raised
              </span>
              <span className="text-[#6e7979]">
                of LKR {target.toLocaleString()}
              </span>
            </div>

            <div className="h-2.5 overflow-hidden rounded-full bg-[#d9f7ea]">
              <div
                className="h-full rounded-full bg-[#00a86b] transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-medium text-[#6e7979]">
            <span>{progress}% funded</span>
            <span className={config.urgent ? "font-bold text-red-600" : ""}>
              {timeLabel}
            </span>
          </div>

          <div className="flex gap-3 pt-2">
            <Link
              to={`/donate/${campaign._id}`}
              className="flex-1 rounded-xl bg-[#004e61] py-3 text-center font-bold text-white transition hover:bg-[#006780]"
            >
              Donate Now
            </Link>

            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(window.location.origin + `/donate/${campaign._id}`);
                alert("Campaign link copied to clipboard!");
              }}
              className="rounded-xl border border-[#dbe4e6] px-4 text-lg transition hover:bg-[#f2f4f6]"
              title="Share Campaign"
            >
              ↗
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ExploreCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [urgencyFilter, setUrgencyFilter] = useState("All Status");
  const [sortBy, setSortBy] = useState("Most Urgent");

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        setLoading(true);
        const res = await getApprovedCampaigns();
        setCampaigns(res.campaigns);
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to load campaigns.");
      } finally {
        setLoading(false);
      }
    };
    fetchCampaigns();
  }, []);

  // Compute derived stats from real data
  const totalFunds = campaigns.reduce(
    (sum, c) => sum + (c.fundraising?.collectedAmount || 0),
    0
  );

  const emergencyCount = campaigns.filter(
    (c) => c.medical?.urgency === "Emergency"
  ).length;

  // Filtered + sorted list
  const filtered = useMemo(() => {
    let list = [...campaigns];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (c) =>
          c.patient?.fullName?.toLowerCase().includes(q) ||
          c.medical?.condition?.toLowerCase().includes(q) ||
          c.medical?.hospital?.toLowerCase().includes(q) ||
          c.fundraising?.title?.toLowerCase().includes(q) ||
          c.patient?.city?.toLowerCase().includes(q)
      );
    }

    if (categoryFilter !== "All Categories") {
      list = list.filter((c) => c.medical?.category === categoryFilter);
    }

    if (urgencyFilter !== "All Status") {
      list = list.filter((c) => c.medical?.urgency === urgencyFilter);
    }

    if (sortBy === "Most Urgent") {
      const order = { Emergency: 0, Urgent: 1, Normal: 2 };
      list.sort(
        (a, b) =>
          (order[a.medical?.urgency] ?? 2) - (order[b.medical?.urgency] ?? 2)
      );
    } else if (sortBy === "Latest") {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === "Nearly Funded") {
      list.sort((b, a) => {
        const pa =
          ((a.fundraising?.collectedAmount || 0) /
            (a.fundraising?.targetAmount || 1)) *
          100;
        const pb =
          ((b.fundraising?.collectedAmount || 0) /
            (b.fundraising?.targetAmount || 1)) *
          100;
        return pa - pb;
      });
    }

    return list;
  }, [campaigns, searchQuery, categoryFilter, urgencyFilter, sortBy]);

  // Extract unique categories for filter dropdown
  const categories = [
    "All Categories",
    ...Array.from(
      new Set(campaigns.map((c) => c.medical?.category).filter(Boolean))
    ),
  ];

  return (
    <main className="min-h-screen bg-[#f7f9fb] px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      {/* Page Header */}
      <section className="mx-auto mb-14 max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <h1 className="mb-5 text-4xl font-extrabold leading-tight text-[#004e61] md:text-5xl">
              Explore Verified Medical Campaigns
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#3e4948] md:text-lg">
              Browse urgent medical cases, support verified patients, and share
              campaigns to help them reach donors faster.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              [campaigns.length.toString(), "Active Campaigns"],
              [`LKR ${(totalFunds / 1_000_000).toFixed(1)}M`, "Total Raised"],
              [emergencyCount.toString(), "Emergency Cases"],
              [`${campaigns.length}+`, "Verified Patients"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-sm font-medium text-[#6e7979]">{label}</p>
                <h3 className="mt-1 text-2xl font-extrabold text-[#004e61]">
                  {value}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="mx-auto mb-12 max-w-7xl rounded-3xl bg-[#f2f4f6] p-5 sm:p-8">
        <div className="mb-6">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by patient name, illness, hospital, or location..."
            className="w-full rounded-2xl border border-[#dbe4e6] bg-white px-5 py-4 text-[#191c1e] outline-none transition placeholder:text-[#9aa5a5] focus:border-[#004e61] focus:ring-2 focus:ring-[#004e61]/10"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Category", categories, categoryFilter, setCategoryFilter],
            ["Urgency", ["All Status", "Emergency", "Urgent", "Normal"], urgencyFilter, setUrgencyFilter],
            ["Sort By", ["Most Urgent", "Latest", "Nearly Funded"], sortBy, setSortBy],
          ].map(([label, options, value, setter]) => (
            <div key={label}>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3e4948]">
                {label}
              </label>
              <select
                value={value}
                onChange={(e) => setter(e.target.value)}
                className="w-full rounded-xl border border-[#dbe4e6] bg-white px-4 py-3 text-sm text-[#191c1e] outline-none focus:border-[#004e61]"
              >
                {options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </section>

      {/* Campaign Grid */}
      <section className="mx-auto max-w-7xl">
        {loading ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-96 animate-pulse rounded-3xl bg-[#e0e3e5]"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-3xl bg-red-50 p-12 text-center text-red-700">
            <p className="text-lg font-bold">Failed to load campaigns</p>
            <p className="mt-1 text-sm">{error}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-3xl bg-white p-16 text-center shadow-sm">
            <p className="text-5xl mb-4">🔍</p>
            <h3 className="text-2xl font-extrabold text-[#004e61] mb-2">
              No campaigns found
            </h3>
            <p className="text-[#6e7979]">
              {campaigns.length === 0
                ? "No approved campaigns are available yet. Check back soon!"
                : "Try adjusting your search or filters."}
            </p>
            {searchQuery || categoryFilter !== "All Categories" || urgencyFilter !== "All Status" ? (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setCategoryFilter("All Categories");
                  setUrgencyFilter("All Status");
                }}
                className="mt-6 rounded-xl bg-[#004e61] px-6 py-3 font-bold text-white hover:bg-[#006780] transition"
              >
                Clear Filters
              </button>
            ) : null}
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-[#6e7979]">
                Showing <span className="font-bold text-[#004e61]">{filtered.length}</span> campaign{filtered.length !== 1 ? "s" : ""}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((campaign) => (
                <CampaignCard key={campaign._id} campaign={campaign} />
              ))}
            </div>
          </>
        )}
      </section>

      {/* CTA Section */}
      <section className="mx-auto mt-28 max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#006780] p-8 text-center shadow-xl md:p-12 lg:text-left">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#6ffbbe]/20 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center justify-between gap-10 lg:flex-row">
            <div className="max-w-xl">
              <h2 className="mb-4 text-3xl font-extrabold text-[#9be3ff] md:text-4xl">
                Know someone who needs medical support?
              </h2>

              <p className="text-base leading-relaxed text-white/80 md:text-lg">
                We provide a clinical sanctuary for those seeking help. Start a
                verified fundraiser in minutes and reach compassionate donors.
              </p>
            </div>

            <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
              <Link
                to="/start-campaign"
                className="rounded-2xl bg-[#6ffbbe] px-8 py-4 text-center font-bold text-[#002113] transition hover:bg-[#4edea3]"
              >
                Start a Campaign
              </Link>

              <Link
                to="/how-it-works"
                className="rounded-2xl border border-white/20 bg-white/10 px-8 py-4 text-center font-bold text-white transition hover:bg-white/20"
              >
                Learn How It Works
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

