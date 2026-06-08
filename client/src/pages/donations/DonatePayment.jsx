import { Link, useParams } from "react-router-dom";

export default function DonatePayment() {
  const { campaignId } = useParams();

  return (
    <main className="min-h-screen bg-[#f7f9fb] px-6 py-16">
      <section className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-extrabold text-[#004e61]">
          Donor Details & Payment
        </h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <form className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-[#004e61]">
              Donor Information
            </h2>

            <input
              placeholder="Full Name"
              className="mt-6 w-full rounded-xl bg-[#f2f4f6] p-4 outline-none"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="mt-4 w-full rounded-xl bg-[#f2f4f6] p-4 outline-none"
            />

            <input
              placeholder="WhatsApp / Phone Number"
              className="mt-4 w-full rounded-xl bg-[#f2f4f6] p-4 outline-none"
            />

            <textarea
              placeholder="Optional message to patient"
              className="mt-4 h-28 w-full rounded-xl bg-[#f2f4f6] p-4 outline-none"
            />

            <label className="mt-4 flex items-center gap-3 text-sm text-[#3e4948]">
              <input type="checkbox" />
              Donate anonymously
            </label>
          </form>

          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-[#004e61]">
              Payment Method
            </h2>

            <div className="mt-6 space-y-4">
              <label className="block cursor-pointer rounded-2xl border border-[#004e61] bg-[#d7f8ec] p-5">
                <input type="radio" name="payment" defaultChecked />
                <span className="ml-3 font-bold text-[#004e61]">
                  Online Card Payment
                </span>
                <p className="mt-2 text-sm text-[#3e4948]">
                  Pay using Visa, Mastercard, PayHere, WebXPay, or Stripe.
                </p>
              </label>

              <label className="block cursor-pointer rounded-2xl border border-[#bec9c8] p-5">
                <input type="radio" name="payment" />
                <span className="ml-3 font-bold text-[#004e61]">
                  Bank Transfer
                </span>
                <p className="mt-2 text-sm text-[#3e4948]">
                  Transfer to verified MediFund account and upload slip.
                </p>
              </label>

              <label className="block cursor-pointer rounded-2xl border border-[#bec9c8] p-5">
                <input type="radio" name="payment" />
                <span className="ml-3 font-bold text-[#004e61]">
                  QR Payment
                </span>
                <p className="mt-2 text-sm text-[#3e4948]">
                  Scan campaign QR using mobile banking app.
                </p>
              </label>
            </div>

            <div className="mt-8 rounded-2xl bg-[#f2f4f6] p-5">
              <div className="flex justify-between">
                <span>Donation Amount</span>
                <strong>LKR 5,000</strong>
              </div>

              <div className="mt-2 flex justify-between">
                <span>Campaign</span>
                <strong>Heart Surgery</strong>
              </div>
            </div>

            <Link
              to={`/donate/${campaignId}/success`}
              className="mt-8 block rounded-2xl bg-[#004e61] py-4 text-center font-bold text-white transition hover:bg-[#006780]"
            >
              Complete Donation
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
