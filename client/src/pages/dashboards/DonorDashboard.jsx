import {
  BarChart3,
  Bell,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Download,
  FileText,
  Filter,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  Medal,
  Plus,
  Search,
  Settings,
  Stethoscope,
  Users,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

export default function DonorDashboard() {
  const { user } = useAuth();

  const donorName = user?.fullName || user?.name || "Donor User";
  const donorEmail = user?.email || "donor@medifund.lk";

  const initials = donorName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const navItems = [
    [LayoutDashboard, "Dashboard", true],
    [HeartHandshake, "Fundraisers", false],
    [Stethoscope, "Patient Care", false],
    [Users, "Donors", false],
    [BarChart3, "Analytics", false],
    [FileText, "Reports", false],
  ];

  const savedCampaigns = [
    {
      title: "Bone Marrow Transplant - Child A",
      raised: "LKR 1,200,000 Raised",
      progress: 75,
      button: "Complete Donation",
      urgent: true,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA5A60y0JsTP1qRiS6G6EOwh82jhaREsQXWYw0rWLsliw4uywgYrQslKVqDjNHGSXvDuIhfhpSfyKTxu2q76f8rTks0-opi4jTD9n2rf4oSDLxhEA5j12-4l9sCBkFml5ZtOXyxSKYkUr9bXOBYNK7GYzBaEa-_QTfxIYJoie8AwUqwbbw2YUezt-5K8RD1d9_zgACpGYKrNLS_tmZaKK9XfWBq9N5QFnLH-fwm4U1heWMBjiWj5qFPeNLhDwtcAiHDVCIx1alWNp8y",
    },
    {
      title: "Cardiac Valve Replacement",
      raised: "LKR 450,000 Raised",
      progress: 40,
      button: "Contribute",
      urgent: false,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD5AJP1z52YRShImQfn_h14aR_RPq5Mak_C37ymkzy1jnjh5CnQ1yFkyZUsVzxTm56i4-m-vBmIS8hUtdLVZ0LtT88CM64LMnenSK1E44hZhLB9e-qp-Nf7b_UYV4ZWQ4RksPd9_9xqQHHG8GVBBNlwW7UWCWMpA_0wAbAxe-KYHm-YHigXanTlIef1Fdlo2q9NUJXs4T2ac8QUNfQuanNrF3ui0sBFIHh2a2nfgfOLhyQtGEeTxQLgN44nHSqVmu8hDClfVmP3ozWB",
    },
    {
      title: "Dialysis Support Fund",
      raised: "LKR 890,000 Raised",
      progress: 92,
      button: "Close Funding",
      urgent: false,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCHhJOXpcSqFwo5cwCIzfXkdDQRR8aiB0OiWXm1fX-riDTCHYUNGKZ0y7xR0UGK-UUbM_EckrgbZFaV8C9i9On95OOkhTH1b3C61fS_1MyrsxS3Jil7wPdGb67XnWK1kMLVUoRWnwVBfX4XBRbYeU5Sa30FVL4rvJrteT80t1Umi0ooQFtSilizYCSRVaZdAtuhICdPTj-DfJa2pfch3te_iVIjkdNWyLP0MVWkVdZNYk4Gtl37ysYAXJu2ArlH2pLqKjfw5CCUNdmi",
    },
  ];

  const donationHistory = [
    {
      recipient: "Nimal Silva",
      case: "Surgery Case #4421",
      date: "Oct 12, 2023",
      amount: "LKR 15,000",
      status: "Completed",
      disabled: false,
    },
    {
      recipient: "National Cancer Fund",
      case: "Institutional Support",
      date: "Sep 28, 2023",
      amount: "LKR 20,000",
      status: "Completed",
      disabled: false,
    },
    {
      recipient: "S. Wickramasinghe",
      case: "Home Recovery Care",
      date: "Sep 05, 2023",
      amount: "LKR 10,200",
      status: "Processing",
      disabled: true,
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f9fb] text-[#191c1e]">
      <aside className="fixed left-0 top-0 z-50 hidden h-full w-64 flex-col bg-[#f2f4f6] p-6 lg:flex">
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#004e61] text-white">
              <Stethoscope size={20} />
            </div>

            <div>
              <h1 className="text-lg font-extrabold leading-none text-[#004e61]">
                MediFund.lk
              </h1>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-[#004e61]">
                Donor Portal
              </p>
            </div>
          </div>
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
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#004e61] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-[#004e61]/20 transition active:scale-95">
            <Plus size={18} />
            Start New Campaign
          </button>

          <a
            href="#"
            className="mt-4 flex items-center gap-3 rounded-xl px-4 py-3 font-bold text-[#3e4948] hover:bg-[#e6e8ea]"
          >
            <CircleHelp size={20} />
            Help Center
          </a>

          <a
            href="#"
            className="flex items-center gap-3 rounded-xl px-4 py-3 font-bold text-[#ba1a1a] hover:bg-red-50"
          >
            <LogOut size={20} />
            Log Out
          </a>
        </div>
      </aside>

      <section className="min-h-screen pb-20 lg:ml-64">
        <header className="sticky top-0 z-40 flex flex-col gap-4 bg-[#f7f9fb]/90 px-4 py-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#004e61]/70">
              Donor Portal
            </span>
            <div className="hidden h-4 w-px bg-[#bec9c8] sm:block" />
            <h2 className="text-xl font-extrabold text-[#004e61]">
              MediFund.lk
            </h2>
          </div>

          <div className="flex items-center justify-between gap-5 sm:justify-end">
            <button className="relative text-[#6e7979] transition hover:text-[#004e61]">
              <Bell size={21} />
              <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-[#ba1a1a]" />
            </button>

            <button className="text-[#6e7979] transition hover:text-[#004e61]">
              <Settings size={21} />
            </button>

            <div className="flex items-center gap-3 border-l border-[#bec9c8]/50 pl-4">
              <div className="text-right">
                <p className="text-sm font-bold leading-none">{donorName}</p>
                <p className="mt-1 text-[10px] text-[#6e7979]">{donorEmail}</p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#004e61]/10 bg-[#b7eaff] text-[#004e61]">
                <span className="text-sm font-extrabold">{initials}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="px-4 pt-8 sm:px-8">
          <section className="grid grid-cols-1 gap-8 xl:grid-cols-12">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#004e61] to-[#006780] p-8 text-white shadow-2xl shadow-[#004e61]/10 xl:col-span-8 xl:p-10">
              <div className="relative z-10">
                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#9be3ff]">
                  Cumulative Impact
                </p>

                <h3 className="mb-8 text-4xl font-extrabold tracking-tight sm:text-5xl">
                  LKR 45,200
                </h3>

                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-12">
                  <div>
                    <p className="text-4xl font-bold">12</p>
                    <p className="text-sm text-[#9be3ff]">Patients Supported</p>
                  </div>

                  <div>
                    <p className="text-4xl font-bold">04</p>
                    <p className="text-sm text-[#9be3ff]">Critical Surgeries</p>
                  </div>

                  <div className="sm:flex-1" />

                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#6cf8bb]/20 p-4">
                    <Medal size={22} className="text-[#6cf8bb]" />
                    <span className="text-sm font-semibold">
                      Gold Certified Impact
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-[#6cf8bb]/10 blur-3xl" />
            </div>

            <div className="grid grid-cols-1 gap-6 xl:col-span-4">
              <button className="rounded-[1.5rem] border-b-2 border-transparent bg-white p-6 text-left shadow-sm transition hover:border-[#004e61] hover:shadow-xl">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#004e61]/10 text-[#004e61]">
                  <Search size={22} />
                </div>
                <h4 className="font-bold text-[#191c1e]">Explore Campaigns</h4>
                <p className="mt-1 text-xs text-[#6e7979]">
                  Discover urgent medical needs
                </p>
              </button>

              <button className="rounded-[1.5rem] border-b-2 border-transparent bg-white p-6 text-left shadow-sm transition hover:border-[#006c49] hover:shadow-xl">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#006c49]/10 text-[#006c49]">
                  <FileText size={22} />
                </div>
                <h4 className="font-bold text-[#191c1e]">Tax Receipt</h4>
                <p className="mt-1 text-xs text-[#6e7979]">
                  Generate 2026 financial summary
                </p>
              </button>
            </div>
          </section>

          <section className="mt-12 flex flex-col gap-4 overflow-hidden rounded-2xl bg-[#f2f4f6] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-4 px-2">
              <div className="flex shrink-0 items-center gap-2 font-bold text-[#006c49]">
                <Bell size={16} />
                <span className="text-xs uppercase tracking-widest">
                  Update
                </span>
              </div>

              <div className="h-4 w-px shrink-0 bg-[#bec9c8]" />

              <p className="truncate text-sm text-[#191c1e]">
                Success! Nimal&apos;s Surgery was successful. Recovery has begun
                at Ward 04.
              </p>
            </div>

            <button className="whitespace-nowrap px-2 text-xs font-bold text-[#004e61] hover:underline">
              View All Updates
            </button>
          </section>

          <section className="mt-20">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="text-2xl font-extrabold text-[#191c1e]">
                  Saved Campaigns
                </h3>
                <p className="mt-1 text-sm text-[#6e7979]">
                  Monitor cases you&apos;ve bookmarked for support
                </p>
              </div>

              <div className="flex gap-2">
                <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e6e8ea] text-[#6e7979] transition hover:bg-[#004e61] hover:text-white">
                  <ChevronLeft size={20} />
                </button>

                <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e6e8ea] text-[#6e7979] transition hover:bg-[#004e61] hover:text-white">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="flex gap-8 overflow-x-auto pb-6">
              {savedCampaigns.map((campaign) => (
                <div
                  key={campaign.title}
                  className="w-80 shrink-0 overflow-hidden rounded-[1.5rem] bg-white shadow-sm transition hover:shadow-xl"
                >
                  <div className="relative h-40">
                    <img
                      src={campaign.image}
                      alt={campaign.title}
                      className="h-full w-full object-cover"
                    />

                    {campaign.urgent && (
                      <span className="absolute right-4 top-4 rounded-full bg-red-600 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                        Urgent
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    <h4 className="truncate font-bold text-[#191c1e]">
                      {campaign.title}
                    </h4>

                    <div className="mb-2 mt-4 flex items-center justify-between text-xs">
                      <span className="font-bold text-[#004e61]">
                        {campaign.raised}
                      </span>
                      <span className="text-[#6e7979]">
                        {campaign.progress}%
                      </span>
                    </div>

                    <div className="mb-6 h-2 overflow-hidden rounded-full bg-[#6cf8bb]/20">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#006c49] to-[#4edea3]"
                        style={{ width: `${campaign.progress}%` }}
                      />
                    </div>

                    <button
                      className={`w-full rounded-xl py-3 text-sm font-bold transition ${
                        campaign.button === "Contribute"
                          ? "border-2 border-[#004e61] text-[#004e61] hover:bg-[#004e61]/5"
                          : "bg-[#004e61] text-white hover:bg-[#006780]"
                      }`}
                    >
                      {campaign.button}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-16">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-2xl font-extrabold text-[#191c1e]">
                Donation History
              </h3>

              <button className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold text-[#004e61] transition hover:bg-[#004e61]/5">
                <Filter size={16} />
                Filter by Date
              </button>
            </div>

            <div className="overflow-hidden rounded-[1.5rem] bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left">
                  <thead>
                    <tr className="border-b border-[#e0e3e5]">
                      {[
                        "Recipient / Campaign",
                        "Date",
                        "Amount",
                        "Status",
                        "Certificate",
                      ].map((head) => (
                        <th
                          key={head}
                          className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-[#6e7979]"
                        >
                          {head}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#f2f4f6]">
                    {donationHistory.map((item) => (
                      <tr
                        key={item.recipient}
                        className="transition hover:bg-[#f7f9fb]"
                      >
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6cf8bb]/20 text-[#006c49]">
                              <HeartHandshake size={18} />
                            </div>

                            <div>
                              <p className="font-bold text-[#191c1e]">
                                {item.recipient}
                              </p>
                              <p className="text-[10px] text-[#6e7979]">
                                {item.case}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-8 py-6 text-sm text-[#6e7979]">
                          {item.date}
                        </td>

                        <td className="px-8 py-6 font-bold text-[#191c1e]">
                          {item.amount}
                        </td>

                        <td className="px-8 py-6">
                          <span
                            className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                              item.status === "Completed"
                                ? "bg-[#6cf8bb]/20 text-[#00714d]"
                                : "bg-[#e6e8ea] text-[#6e7979]"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>

                        <td className="px-8 py-6 text-right">
                          <button
                            disabled={item.disabled}
                            className={`rounded-lg p-2 transition ${
                              item.disabled
                                ? "cursor-not-allowed text-[#bec9c8]"
                                : "text-[#004e61] hover:bg-[#004e61]/5"
                            }`}
                          >
                            <Download size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-[#f2f4f6] p-6 text-center">
                <button className="text-sm font-bold text-[#006780] hover:underline">
                  View Entire Contribution History
                </button>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
