import { useState, useEffect } from "react";
import {
  BarChart3,
  Bell,
  CircleHelp,
  DollarSign,
  FileCheck,
  LayoutDashboard,
  LogOut,
  ShieldAlert,
  TrendingUp,
  Users,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { getAllCampaignsAdmin, updateCampaignStatus } from "../../api/campaignApi";

export default function AdminDashboard() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      const res = await getAllCampaignsAdmin(token);
      setCampaigns(res.campaigns);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to load campaigns.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchCampaigns();
    }
  }, [token]);

  const handleStatusUpdate = async (id, status) => {
    try {
      setUpdatingId(id);
      await updateCampaignStatus(id, status, token);
      alert(`Campaign application has been ${status === "approved" ? "approved" : "rejected"} successfully.`);
      setSelectedCampaign(null);
      fetchCampaigns(); // Reload list
    } catch (err) {
      alert(err.message || "Failed to update campaign status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const adminName = user?.fullName || user?.name || "Admin User";
  const adminEmail = user?.email || "admin@medifund.lk";

  const initials = adminName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const navItems = [
    [LayoutDashboard, "Dashboard", true],
    [FileCheck, "Verification Queue", false],
    [Users, "User Management", false],
    [DollarSign, "Donations", false],
    [BarChart3, "Analytics", false],
  ];

  // Calculate dynamic stats
  const totalCampaigns = campaigns.length;
  const pendingCount = campaigns.filter((c) => c.status === "pending").length;
  const approvedCount = campaigns.filter((c) => c.status === "approved").length;

  const totalFundsRaised = campaigns
    .filter((c) => c.status === "approved")
    .reduce((sum, c) => sum + (c.fundraising?.collectedAmount || 0), 0);

  const stats = [
    ["Total Campaigns", totalCampaigns.toLocaleString(), "All time requests", "text-[#004e61]"],
    ["Pending Review", pendingCount.toLocaleString(), "Awaiting verification", "text-[#663f00]"],
    ["Approved", approvedCount.toLocaleString(), "Live on platform", "text-[#006c49]"],
  ];

  const pendingCampaigns = campaigns.filter((c) => c.status === "pending");

  return (
    <main className="min-h-screen bg-[#f7f9fb] text-[#191c1e]">
      <aside className="fixed left-0 top-0 z-40 hidden h-full w-64 flex-col bg-[#f2f4f6] p-6 lg:flex">
        <div className="mb-8">
          <h1 className="text-lg font-extrabold text-[#004e61]">MediFund.lk</h1>

          <p className="text-xs font-bold uppercase tracking-widest text-[#6e7979]">
            Admin Portal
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
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 font-bold text-[#ba1a1a] transition hover:bg-red-50"
          >
            <LogOut size={20} />
            Log Out
          </button>
        </div>
      </aside>

      <section className="px-4 py-8 sm:px-6 lg:ml-64 lg:p-8">
        <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold text-[#004e61]">
              Platform Oversight
            </h2>

            <p className="text-[#6e7979]">
              System status:{" "}
              <span className="font-semibold text-[#006c49]">Active</span>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative rounded-full bg-white p-3 text-[#6e7979] shadow-sm hover:text-[#004e61]">
              <Bell size={20} />
              <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-[#ba1a1a]" />
            </button>

            <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-bold text-[#191c1e]">{adminName}</p>

                <p className="text-xs text-[#6e7979]">{adminEmail}</p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#b7eaff] text-[#004e61]">
                <span className="text-sm font-extrabold">{initials}</span>
              </div>
            </div>
          </div>
        </header>

        {loading ? (
          <div className="flex h-64 items-center justify-center rounded-2xl bg-white shadow-sm mb-10">
            <p className="font-bold text-[#004e61]">Loading admin overview...</p>
          </div>
        ) : error ? (
          <div className="rounded-2xl bg-red-50 p-8 text-center text-red-700 shadow-sm mb-10">
            <p className="font-bold">Error loading stats</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        ) : (
          <>
            <section className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
              {stats.map(([label, value, sub, color]) => (
                <div key={label} className="rounded-2xl bg-white p-6 shadow-sm">
                  <p className="text-sm font-medium text-[#6e7979]">{label}</p>

                  <h3 className={`mt-2 text-3xl font-extrabold ${color}`}>
                    {value}
                  </h3>

                  <p className="mt-1 flex items-center gap-1 text-xs text-[#006c49]">
                    <TrendingUp size={13} />
                    {sub}
                  </p>
                </div>
              ))}

              <div className="rounded-2xl bg-gradient-to-br from-[#004e61] to-[#006780] p-6 text-white shadow-sm sm:col-span-2">
                <p className="text-sm text-white/80">Total Funds Raised</p>
                <h3 className="mt-2 text-4xl font-extrabold">LKR {totalFundsRaised.toLocaleString()}</h3>
                <p className="mt-2 text-sm text-white/70">Securely processed</p>
              </div>
            </section>

            <section className="mb-10 grid grid-cols-1 gap-8 xl:grid-cols-3">
              <div className="overflow-hidden rounded-2xl bg-white shadow-sm xl:col-span-2">
                <div className="flex items-center justify-between border-b border-[#e0e3e5] p-6">
                  <h3 className="text-lg font-bold text-[#004e61]">
                    Verification Queue
                  </h3>

                  <button className="text-sm font-bold text-[#004e61] hover:underline">
                    View Full Queue ({pendingCampaigns.length}) →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px] text-left">
                    <thead className="bg-[#f2f4f6] text-xs uppercase tracking-wider text-[#6e7979]">
                      <tr>
                        <th className="px-6 py-4">Patient / Campaign</th>
                        <th className="px-6 py-4">Submission</th>
                        <th className="px-6 py-4">Hospital</th>
                        <th className="px-6 py-4 text-center">Urgency</th>
                        <th className="px-6 py-4 text-right">Action</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-[#e0e3e5]">
                      {pendingCampaigns.length === 0 ? (
                        <tr>
                          <td colSpan="5" className="px-6 py-8 text-center text-[#6e7979] italic">
                            No campaigns currently awaiting verification.
                          </td>
                        </tr>
                      ) : (
                        pendingCampaigns.map((campaign) => {
                          const patientName = campaign.patient?.fullName || "N/A";
                          const condition = campaign.medical?.condition || "N/A";

                          const date = new Date(campaign.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          });

                          const hospital = campaign.medical?.hospital || "N/A";
                          const urgency = campaign.medical?.urgency || "Normal";

                          return (
                            <tr key={campaign._id} className="hover:bg-[#f7f9fb]">
                              <td className="px-6 py-4">
                                <p className="font-bold">{patientName}</p>
                                <p className="text-xs text-[#6e7979]">{condition}</p>
                              </td>
                              <td className="px-6 py-4 text-sm text-[#6e7979]">
                                {date}
                              </td>
                              <td className="px-6 py-4 text-sm">{hospital}</td>
                              <td className="px-6 py-4 text-center">
                                <span
                                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                                    urgency === "Emergency"
                                      ? "bg-red-100 text-red-700"
                                      : urgency === "Urgent"
                                        ? "bg-orange-100 text-orange-700"
                                        : "bg-[#6cf8bb] text-[#00714d]"
                                  }`}
                                >
                                  {urgency}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-right">
                                <button
                                  onClick={() => setSelectedCampaign(campaign)}
                                  className="rounded-lg bg-[#004e61] px-4 py-2 text-xs font-bold text-white hover:bg-[#006780]"
                                >
                                  Review
                                </button>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <h4 className="font-bold text-[#004e61]">Security Alerts</h4>
                    <ShieldAlert className="text-[#ba1a1a]" size={22} />
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                      <p className="mb-1 text-xs font-bold uppercase text-red-600">
                        Clinical Safeguard
                      </p>
                      <p className="text-sm">
                        All files undergo format verification. Make sure uploads match the patient NIC.
                      </p>
                    </div>

                    <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
                      <p className="mb-1 text-xs font-bold uppercase text-orange-700">
                        Audit Trail
                      </p>
                      <p className="text-sm">
                        Approvals and rejections are logged to trace medical trust generation.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-white p-6 shadow-sm">
                  <h4 className="mb-6 font-bold text-[#004e61]">Donation Volume</h4>

                  <div className="flex h-32 items-end justify-between gap-2">
                    {[40, 65, 55, 85, 95, 75].map((height, index) => (
                      <div
                        key={index}
                        className={`w-full rounded-t-md ${
                          index === 4 ? "bg-[#004e61]" : "bg-[#e0e3e5]"
                        }`}
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>

                  <div className="mt-3 flex justify-between text-[10px] font-bold uppercase text-[#6e7979]">
                    {["May", "Jun", "Jul", "Aug", "Sep", "Oct"].map((month) => (
                      <span key={month}>{month}</span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* Modal for Campaign Application Review */}
        {selectedCampaign && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto backdrop-blur-sm">
            <div className="relative w-full max-w-4xl rounded-3xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto text-[#191c1e]">
              <button
                onClick={() => setSelectedCampaign(null)}
                className="absolute right-6 top-6 text-[#6e7979] hover:text-black font-extrabold text-xl p-2 transition"
              >
                ✕
              </button>

              <div className="border-b pb-4 mb-6">
                <span className="mb-2 inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-bold uppercase text-orange-700">
                  Verification Audit
                </span>
                <h3 className="text-2xl font-extrabold text-[#004e61]">
                  Campaign Review: {selectedCampaign.fundraising?.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Patient Information Section */}
                <div className="space-y-4 bg-[#f7f9fb] p-5 rounded-2xl">
                  <h4 className="font-extrabold text-[#004e61] border-b pb-2">Patient Details</h4>
                  <p className="text-sm"><strong>Full Name:</strong> {selectedCampaign.patient?.fullName}</p>
                  <p className="text-sm"><strong>Age / Gender:</strong> {selectedCampaign.patient?.age} / {selectedCampaign.patient?.gender}</p>
                  <p className="text-sm"><strong>NIC/Passport:</strong> {selectedCampaign.patient?.nic}</p>
                  <p className="text-sm"><strong>Address:</strong> {selectedCampaign.patient?.address}, {selectedCampaign.patient?.city}</p>
                  <p className="text-sm"><strong>Contact Phone:</strong> {selectedCampaign.patient?.phone}</p>
                  <p className="text-sm"><strong>Contact Email:</strong> {selectedCampaign.patient?.email}</p>

                  <h4 className="font-extrabold text-[#004e61] border-b pb-2 pt-4">Bank Trust Details</h4>
                  <p className="text-sm"><strong>Holder Name:</strong> {selectedCampaign.contact?.accountHolder}</p>
                  <p className="text-sm"><strong>Bank & Branch:</strong> {selectedCampaign.contact?.bankName} ({selectedCampaign.contact?.branch})</p>
                  <p className="text-sm"><strong>Account Number:</strong> {selectedCampaign.contact?.accountNumber}</p>
                </div>

                {/* Medical and Fundraising Details */}
                <div className="space-y-4 bg-[#f7f9fb] p-5 rounded-2xl">
                  <h4 className="font-extrabold text-[#004e61] border-b pb-2">Medical Profile</h4>
                  <p className="text-sm"><strong>Condition:</strong> {selectedCampaign.medical?.condition}</p>
                  <p className="text-sm"><strong>Category:</strong> {selectedCampaign.medical?.category}</p>
                  <p className="text-sm"><strong>Treatment:</strong> {selectedCampaign.medical?.treatment}</p>
                  <p className="text-sm"><strong>Hospital:</strong> {selectedCampaign.medical?.hospital}</p>
                  <p className="text-sm"><strong>Consultant:</strong> {selectedCampaign.medical?.doctor}</p>
                  <p className="text-sm"><strong>Duration:</strong> {selectedCampaign.medical?.startDate ? new Date(selectedCampaign.medical.startDate).toLocaleDateString() : 'N/A'} to {selectedCampaign.medical?.endDate ? new Date(selectedCampaign.medical.endDate).toLocaleDateString() : 'N/A'}</p>
                  <p className="text-sm leading-relaxed"><strong>Medical Summary:</strong> {selectedCampaign.medical?.summary}</p>

                  <h4 className="font-extrabold text-[#004e61] border-b pb-2 pt-4">Financing</h4>
                  <p className="text-sm"><strong>Target Goal:</strong> LKR {selectedCampaign.fundraising?.targetAmount?.toLocaleString()}</p>
                  <p className="text-sm"><strong>Required Deadline:</strong> {selectedCampaign.fundraising?.deadline ? new Date(selectedCampaign.fundraising.deadline).toLocaleDateString() : 'N/A'}</p>
                </div>
              </div>

              {/* Uploaded Verification Documents */}
              <div className="mb-8 bg-[#f7f9fb] p-5 rounded-2xl">
                <h4 className="font-extrabold text-[#004e61] border-b pb-3 mb-4">Uploaded Verification Documents</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                  {selectedCampaign.documents &&
                    Object.entries(selectedCampaign.documents).map(([key, value]) => {
                      if (!value) return null;
                      const label = key
                        .replace(/([A-Z])/g, " $1")
                        .replace(/^./, (str) => str.toUpperCase());

                      const fileUrl = value.startsWith("http")
                        ? value
                        : `http://localhost:5000${value}`;

                      return (
                        <a
                          key={key}
                          href={fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex flex-col items-center justify-center p-4 border rounded-2xl bg-white hover:bg-[#e6f7ff] hover:border-[#004e61] text-center transition"
                        >
                          <span className="text-3xl mb-2">📄</span>
                          <span className="text-[11px] font-bold text-[#004e61] break-all">{label}</span>
                        </a>
                      );
                    })}
                </div>
              </div>

              {/* Moderation Controls */}
              <div className="flex gap-4 justify-end border-t pt-6">
                <button
                  disabled={updatingId !== null}
                  onClick={() => handleStatusUpdate(selectedCampaign._id, "rejected")}
                  className="rounded-xl border border-red-200 bg-red-50 px-6 py-3 font-bold text-[#ba1a1a] hover:bg-red-100 transition disabled:opacity-50"
                >
                  {updatingId === selectedCampaign._id ? "Processing..." : "Reject Application"}
                </button>
                <button
                  disabled={updatingId !== null}
                  onClick={() => handleStatusUpdate(selectedCampaign._id, "approved")}
                  className="rounded-xl bg-[#006c49] px-6 py-3 font-bold text-white hover:bg-[#005237] transition disabled:opacity-50"
                >
                  {updatingId === selectedCampaign._id ? "Processing..." : "Approve & Publish"}
                </button>
              </div>
            </div>
          </div>
        )}

        <section className="rounded-[2rem] border border-[#bec9c8]/30 bg-[#f2f4f6] p-6 sm:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h3 className="mb-2 text-2xl font-extrabold text-[#004e61]">
                Automated Fraud Detection
              </h3>

              <p className="leading-relaxed text-[#3e4948]">
                Our clinical-grade verification system has flagged{" "}
                <span className="font-bold text-[#004e61]">
                  0 suspicious entries
                </span>{" "}
                this week.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white px-6 py-4 text-center">
                <span className="block text-2xl font-extrabold text-[#006c49]">
                  100%
                </span>
                <span className="text-[10px] font-bold uppercase text-[#6e7979]">
                  Security Rate
                </span>
              </div>

              <div className="rounded-2xl bg-white px-6 py-4 text-center">
                <span className="block text-2xl font-extrabold text-[#004e61]">
                  1.2s
                </span>
                <span className="text-[10px] font-bold uppercase text-[#6e7979]">
                  API Latency
                </span>
              </div>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}

