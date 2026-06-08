import { Link } from "react-router-dom";

import { campaigns } from "../data/campaign";
import DonationProgress from "../components/campaign/DonationProgress";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-[#f7f9fb] px-6 pb-16 pt-32">
      <section className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-4xl font-extrabold text-[#004e61]">
              Dashboard
            </h1>
            <p className="mt-2 text-[#6e7979]">
              Manage campaigns and view donation progress.
            </p>
          </div>

          <Link
            to="/start-campaign"
            className="rounded-xl bg-[#004e61] px-6 py-3 text-center font-bold text-white"
          >
            Start New Campaign
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow">
            <p className="text-[#6e7979]">Total Campaigns</p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#004e61]">
              {campaigns.length}
            </h2>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow">
            <p className="text-[#6e7979]">Total Raised</p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#004e61]">
              LKR{" "}
              {campaigns
                .reduce((total, item) => total + item.raised, 0)
                .toLocaleString()}
            </h2>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow">
            <p className="text-[#6e7979]">Urgent Cases</p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#004e61]">
              {campaigns.filter((item) => item.urgent).length}
            </h2>
          </div>
        </div>

        <div className="mt-10 space-y-6">
          {campaigns.map((campaign) => (
            <div key={campaign.id} className="rounded-3xl bg-white p-6 shadow">
              <h2 className="text-2xl font-bold text-[#004e61]">
                {campaign.name}
              </h2>
              <p className="mt-1 text-[#6e7979]">{campaign.condition}</p>
              <DonationProgress raised={campaign.raised} goal={campaign.goal} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
