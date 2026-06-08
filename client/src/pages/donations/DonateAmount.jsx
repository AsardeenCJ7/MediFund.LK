import { Link, useParams } from "react-router-dom";

export default function DonateAmount() {
  const { campaignId } = useParams();

  const amounts = [500, 1000, 2500, 5000, 10000];

  return (
    <main className="min-h-screen bg-[#f7f9fb] px-6 py-16">
      <section className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-extrabold text-[#004e61]">
          Choose Donation Amount
        </h1>

        <p className="mt-3 text-[#6e7979]">
          Support this verified medical campaign securely.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-sm lg:col-span-1">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900"
              alt="Patient"
              className="h-48 w-full rounded-2xl object-cover"
            />

            <h2 className="mt-5 text-2xl font-bold text-[#004e61]">
              Immediate Heart Surgery
            </h2>

            <p className="mt-2 text-[#6e7979]">National Hospital, Colombo</p>

            <div className="mt-6">
              <div className="flex justify-between text-sm font-bold">
                <span>LKR 2.1M raised</span>
                <span className="text-[#006c49]">46%</span>
              </div>

              <div className="mt-2 h-3 overflow-hidden rounded-full bg-[#e0e3e5]">
                <div className="h-full w-[46%] rounded-full bg-[#006c49]" />
              </div>

              <p className="mt-2 text-sm text-[#6e7979]">Goal: LKR 4.5M</p>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm lg:col-span-2">
            <h2 className="text-2xl font-bold text-[#004e61]">Select Amount</h2>

            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
              {amounts.map((amount) => (
                <button
                  key={amount}
                  className="rounded-2xl border border-[#bec9c8] px-5 py-4 font-bold text-[#004e61] transition hover:border-[#004e61] hover:bg-[#d7f8ec]"
                >
                  LKR {amount.toLocaleString()}
                </button>
              ))}
            </div>

            <input
              type="number"
              placeholder="Custom amount in LKR"
              className="mt-6 w-full rounded-2xl bg-[#f2f4f6] p-4 outline-none focus:ring-2 focus:ring-[#004e61]/20"
            />

            <Link
              to={`/donate/${campaignId}/payment`}
              className="mt-8 block rounded-2xl bg-[#004e61] py-4 text-center font-bold text-white transition hover:bg-[#006780]"
            >
              Continue to Payment
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
