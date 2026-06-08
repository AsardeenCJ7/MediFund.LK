import { Link, useParams } from "react-router-dom";

export default function DonationSuccess() {
  const { campaignId } = useParams();

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f9fb] px-6 py-16">
      <section className="max-w-2xl rounded-[2rem] bg-white p-10 text-center shadow-xl">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#d7f8ec] text-4xl">
          ✅
        </div>

        <h1 className="mt-6 text-4xl font-extrabold text-[#004e61]">
          Thank You for Your Donation
        </h1>

        <p className="mt-4 text-[#6e7979]">
          Your contribution has been recorded successfully. A receipt and donor
          certificate can be downloaded below.
        </p>

        <div className="mt-8 rounded-2xl bg-[#f2f4f6] p-6 text-left">
          <p className="flex justify-between">
            <span>Donation Amount</span>
            <strong>LKR 5,000</strong>
          </p>

          <p className="mt-3 flex justify-between">
            <span>Transaction ID</span>
            <strong>MF-{campaignId}-2026</strong>
          </p>

          <p className="mt-3 flex justify-between">
            <span>Status</span>
            <strong className="text-[#006c49]">Successful</strong>
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <button className="rounded-xl bg-[#004e61] py-4 font-bold text-white">
            Download Certificate
          </button>

          <button className="rounded-xl border border-[#bec9c8] py-4 font-bold text-[#004e61]">
            Download Receipt
          </button>
        </div>

        <div className="mt-6 flex justify-center gap-4">
          <Link to="/campaigns" className="font-bold text-[#004e61]">
            Back to Campaigns
          </Link>

          <Link to="/" className="font-bold text-[#006c49]">
            Go Home
          </Link>
        </div>
      </section>
    </main>
  );
}
