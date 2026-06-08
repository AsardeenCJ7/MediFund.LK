import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bell,
  CircleHelp,
  Download,
  FileText,
  Heart,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  Settings,
  Share2,
  Upload,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { getMyCampaigns } from "../../api/campaignApi";

export default function PatientDashboard() {
  const navigate = useNavigate();
  const { user, token, logout } = useAuth();
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const patientName = user?.fullName || user?.name || "Patient User";
  const patientEmail = user?.email || "patient@medifund.lk";

  const initials = patientName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        setLoading(true);
        const res = await getMyCampaigns(token);
        setCampaigns(res.campaigns);
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to load campaigns.");
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchCampaigns();
    }
  }, [token]);

  const navItems = [
    [LayoutDashboard, "Dashboard", true],
    [Heart, "My Campaign", false],
    [FileText, "Documents", false],
    [Bell, "Updates", false],
    [Settings, "Settings", false],
  ];

  const activeCampaign = campaigns[0];

  const donors = [
    {
      name: "Kamal Silva",
      amount: "LKR 50,000",
      time: "2 hours ago",
      message: "Wishing for a speedy recovery!",
      initials: "KS",
    },
    {
      name: "Anonymous",
      amount: "LKR 100,000",
      time: "5 hours ago",
      message: "—",
      initials: "AN",
    },
    {
      name: "Nilanthi Raj",
      amount: "LKR 10,000",
      time: "Yesterday",
      message: "Stay strong Amara!",
      initials: "NR",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f9fb] text-[#191c1e]">
      <aside className="fixed left-0 top-0 z-40 hidden h-full w-64 flex-col bg-[#f2f4f6] p-6 lg:flex">
        <div className="mb-8">
          <h1 className="text-xl font-extrabold text-[#004e61]">MediFund.lk</h1>
          <p className="text-xs uppercase tracking-widest text-[#6e7979]">
            Patient Portal
          </p>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map(([Icon, label, active]) => (
            <a
              key={label}
              href="#"
              className={`flex items-center gap-3 rounded-xl px-4 py-3 font-bold transition ${
                active
                  ? "bg-[#6cf8bb] text-[#00714d]"
                  : "text-[#3e4948] hover:bg-[#e6e8ea]"
              }`}
            >
              <Icon size={20} />
              {label}
            </a>
          ))}
        </nav>

        <div className="space-y-2 border-t border-[#bec9c8]/40 pt-6">
          <a
            href="#"
            className="flex items-center gap-3 rounded-xl px-4 py-3 font-bold text-[#3e4948] hover:bg-[#e6e8ea]"
          >
            <CircleHelp size={20} />
            Help Center
          </a>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 font-bold text-[#ba1a1a] transition hover:bg-red-50"
          >
            <LogOut size={20} />
            Log Out
          </button>
        </div>
      </aside>

      <section className="px-4 py-8 sm:px-6 lg:ml-64 lg:p-10">
        <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="mb-3 inline-block rounded-full bg-[#6cf8bb] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#00714d]">
              Patient Portal
            </span>
            <h1 className="text-4xl font-extrabold text-[#004e61]">
              MediFund.lk
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="font-bold text-[#191c1e]">{patientName}</p>
              <p className="text-sm text-[#6e7979]">{patientEmail}</p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#b7eaff] text-[#004e61]">
              <span className="text-sm font-extrabold">{initials}</span>
            </div>
          </div>
        </header>

        {loading ? (
          <div className="flex h-64 items-center justify-center rounded-[2rem] bg-white shadow-sm">
            <p className="font-bold text-[#004e61]">Loading your dashboard...</p>
          </div>
        ) : error ? (
          <div className="rounded-[2rem] bg-red-50 p-8 text-center text-red-700 shadow-sm">
            <p className="font-bold">Error loading dashboard</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        ) : !activeCampaign ? (
          /* Empty State - Prompt to Create Campaign */
          <section className="rounded-[2rem] border border-[#bec9c8]/30 bg-white p-8 shadow-sm text-center py-16">
            <Heart size={48} className="mx-auto text-[#bec9c8] mb-4" />
            <h2 className="text-2xl font-extrabold text-[#004e61] mb-2">
              No Campaigns Created Yet
            </h2>
            <p className="max-w-xl mx-auto text-[#6e7979] mb-8">
              Submit your medical details, diagnostic documents, and fundraising target to launch a verified medical campaign.
            </p>
            <Link
              to="/start-campaign"
              className="inline-flex items-center gap-2 rounded-xl bg-[#004e61] px-6 py-4 font-bold text-white transition hover:bg-[#006780]"
            >
              <PlusCircle size={20} />
              Start Your Campaign
            </Link>
          </section>
        ) : (
          /* Active Campaign Layout */
          <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
            <section className="xl:col-span-8">
              <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#004e61] to-[#006780] p-8 text-white shadow-2xl lg:p-10">
                <div className="absolute right-0 top-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6cf8bb]/10 blur-3xl" />

                <div className="relative z-10">
                  <div className="mb-4 flex items-center gap-2">
                    <Heart size={18} className="text-[#6cf8bb]" />
                    <span className="text-xs font-bold uppercase tracking-widest text-[#6cf8bb]">
                      {activeCampaign.status === "approved"
                        ? "Active Campaign"
                        : `Review Status: ${activeCampaign.status.toUpperCase()}`}
                    </span>
                  </div>

                  <h2 className="mb-6 text-3xl font-extrabold leading-tight lg:text-5xl">
                    {activeCampaign.fundraising.title}
                  </h2>

                  <div>
                    <div className="mb-2 flex items-end justify-between">
                      <p className="text-lg text-[#9be3ff]">
                        Raised:{" "}
                        <span className="ml-2 font-bold text-white">
                          LKR {(activeCampaign.fundraising.collectedAmount || 0).toLocaleString()}
                        </span>{" "}
                        / {(activeCampaign.fundraising.targetAmount || 0).toLocaleString()}
                      </p>
                      <span className="text-2xl font-extrabold text-[#6cf8bb]">
                        {Math.round(
                          ((activeCampaign.fundraising.collectedAmount || 0) /
                            (activeCampaign.fundraising.targetAmount || 1)) *
                            100
                        )}%
                      </span>
                    </div>

                    <div className="h-3 w-full overflow-hidden rounded-full bg-white/20">
                      <div
                        className="h-full rounded-full bg-[#6cf8bb]"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.round(
                              ((activeCampaign.fundraising.collectedAmount || 0) /
                                (activeCampaign.fundraising.targetAmount || 1)) *
                                100
                            )
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <button className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-[#004e61] transition hover:bg-[#6cf8bb]">
                      <Share2 size={18} />
                      Share Campaign
                    </button>

                    <Link
                      to={`/campaigns`}
                      className="rounded-xl border border-white/30 px-6 py-3 font-bold text-white transition hover:bg-white/10 flex items-center justify-center"
                    >
                      View Public Page
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            <section className="xl:col-span-4">
              <div className="flex h-full flex-col items-center justify-center rounded-[2rem] bg-white p-8 text-center shadow-sm">
                <p className="mb-6 text-xs font-bold uppercase tracking-widest text-[#6e7979]">
                  Direct Donation QR
                </p>

                {activeCampaign.status === "approved" ? (
                  <>
                    <div className="mb-6 rounded-2xl bg-[#f2f4f6] p-6">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=MediFund-Campaign-${activeCampaign._id}`}
                        alt="QR Code"
                        className="h-40 w-40"
                      />
                    </div>
                    <p className="mb-6 max-w-[220px] text-sm text-[#6e7979]">
                      Scan to donate directly to the hospital trust account.
                    </p>
                    <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#f2f4f6] py-4 font-bold text-[#004e61] transition hover:bg-[#004e61] hover:text-white">
                      <Download size={18} />
                      Download QR
                    </button>
                  </>
                ) : (
                  <div className="p-4 text-[#6e7979] text-sm italic">
                    QR code and trust details will generate automatically once the campaign is approved by administrators.
                  </div>
                )}
              </div>
            </section>

            <section className="xl:col-span-6">
              <div className="h-full rounded-[2rem] bg-white p-8 shadow-sm">
                <div className="mb-8 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-[#004e61]">
                    Verification Documents
                  </h3>
                  <FileText size={22} className="text-[#6e7979]" />
                </div>

                <div className="space-y-4">
                  {activeCampaign.documents &&
                    Object.entries(activeCampaign.documents).map(([key, value]) => {
                      if (!value) return null;
                      const displayName = key
                        .replace(/([A-Z])/g, " $1")
                        .replace(/^./, (str) => str.toUpperCase());
                      
                      const fileUrl = value.startsWith("http")
                        ? value
                        : `http://localhost:5000${value}`;

                      return (
                        <div
                          key={key}
                          className="rounded-xl border border-[#e0e3e5] bg-[#f7f9fb] p-4 flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <FileText size={18} className="text-[#006c49]" />
                            <a
                              href={fileUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-sm font-semibold text-[#004e61] hover:underline"
                            >
                              {displayName}
                            </a>
                          </div>
                          <span
                            className={`text-xs font-bold uppercase ${
                              activeCampaign.status === "approved"
                                ? "text-[#006c49]"
                                : "text-orange-600"
                            }`}
                          >
                            {activeCampaign.status === "approved" ? "Verified" : "Pending"}
                          </span>
                        </div>
                      );
                    })}
                </div>
              </div>
            </section>

            <section className="xl:col-span-6">
              <div className="h-full rounded-[2rem] bg-white p-8 shadow-sm">
                <h3 className="mb-8 text-xl font-bold text-[#004e61]">
                  Post an Update
                </h3>

                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#3e4948]">
                      Update Message
                    </label>
                    <textarea
                      rows="5"
                      placeholder="Share a health update or thank your donors..."
                      className="w-full rounded-xl border-0 bg-[#f2f4f6] p-4 outline-none focus:ring-2 focus:ring-[#004e61]/20"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-[#6e7979] hover:bg-[#f2f4f6]"
                      >
                        <Upload size={18} />
                      </button>
                      <button
                        type="button"
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-[#6e7979] hover:bg-[#f2f4f6]"
                      >
                        <FileText size={18} />
                      </button>
                    </div>

                    <button
                      type="submit"
                      className="rounded-xl bg-[#004e61] px-8 py-3 font-bold text-white transition hover:bg-[#006780]"
                    >
                      Post Update
                    </button>
                  </div>
                </form>
              </div>
            </section>

            {activeCampaign.status === "approved" && (
              <section className="xl:col-span-12">
                <div className="rounded-[2rem] bg-white p-8 shadow-sm">
                  <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-2xl font-bold text-[#004e61]">
                      Recent Generous Donors
                    </h3>
                    <button className="font-bold text-[#004e61] hover:underline">
                      View All →
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px]">
                      <thead>
                        <tr className="border-b border-[#e0e3e5] text-left text-xs uppercase tracking-widest text-[#6e7979]">
                          <th className="px-4 pb-4">Donor</th>
                          <th className="px-4 pb-4">Amount</th>
                          <th className="px-4 pb-4">Date</th>
                          <th className="px-4 pb-4">Status</th>
                          <th className="px-4 pb-4 text-right">Message</th>
                        </tr>
                      </thead>

                      <tbody>
                        {donors.map((donor) => (
                          <tr
                            key={donor.name}
                            className="border-b border-[#f2f4f6] hover:bg-[#f7f9fb]"
                          >
                            <td className="px-4 py-6">
                              <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#b7eaff] text-xs font-bold text-[#004e61]">
                                  {donor.initials}
                                </div>
                                <span className="font-bold">{donor.name}</span>
                              </div>
                            </td>
                            <td className="px-4 py-6 font-bold text-[#006c49]">
                              {donor.amount}
                            </td>
                            <td className="px-4 py-6 text-sm text-[#6e7979]">
                              {donor.time}
                            </td>
                            <td className="px-4 py-6">
                              <span className="rounded-full bg-[#6cf8bb] px-3 py-1 text-xs font-bold text-[#00714d]">
                                VERIFIED
                              </span>
                            </td>
                            <td className="px-4 py-6 text-right text-sm italic text-[#6e7979]">
                              "{donor.message}"
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}
          </div>
        )}

        <footer className="mt-20 border-t border-[#e0e3e5] py-10 text-center">
          <p className="text-sm text-[#6e7979]">
            MediFund.lk — Secure Healthcare Fundraising Platform
          </p>
          <p className="mt-1 text-xs uppercase tracking-widest text-[#bec9c8]">
            © 2026 Clinical Sanctuary Systems
          </p>
        </footer>
      </section>
    </main>
  );
}
