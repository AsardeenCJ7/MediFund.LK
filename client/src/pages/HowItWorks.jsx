import { Link } from "react-router-dom";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Create Campaign",
      icon: "🏥",
      desc: "Patients or relatives submit medical details, hospital information, target amount, and supporting documents.",
    },
    {
      number: "02",
      title: "Verify Medical Case",
      icon: "✔",
      desc: "Our partnered hospitals and admins review every uploaded document carefully.",
    },
    {
      number: "03",
      title: "Publish Campaign",
      icon: "🌍",
      desc: "Approved campaigns go live with donation tracking and verified badges.",
    },
    {
      number: "04",
      title: "Share Everywhere",
      icon: "🔗",
      desc: "Share campaigns through social media and QR-based offline fundraising.",
    },
    {
      number: "05",
      title: "Donate Securely",
      icon: "💳",
      desc: "Supporters donate securely through trusted payment gateways.",
    },
    {
      number: "06",
      title: "Receive Updates",
      icon: "📄",
      desc: "Donors receive certificates and real-time patient recovery updates.",
    },
  ];

  return (
    <main className="bg-[#f7f9fb] pb-16 pt-28">
      <section className="mx-auto mb-20 max-w-6xl px-4 text-center sm:px-6">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#6cf8bb] px-4 py-1.5 text-sm font-semibold text-[#00714d]">
          <span className="text-black">✔</span>
          Trust-First Medical Crowdfunding
        </div>

        <h1 className="mb-5 text-4xl font-extrabold leading-tight text-[#004e61] md:text-6xl">
          How MediFund Works
        </h1>

        <p className="mx-auto max-w-3xl text-base leading-relaxed text-[#3e4948] md:text-xl">
          A trusted digital and QR-based medical fundraising platform that
          connects patients, donors, hospitals, volunteers, and admins.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group relative rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#004e61] hover:shadow-lg"
            >
              <div className="absolute right-6 top-5 text-4xl font-black text-[#dbe4e6]">
                {step.number}
              </div>

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#eef8fc] text-2xl text-black transition-all duration-300 group-hover:bg-[#006780] group-hover:text-white">
                {step.icon}
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#004e61] transition-colors duration-300 group-hover:text-white">
                {step.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#3e4948] transition-colors duration-300 group-hover:text-[#d7f5ff]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-5 text-3xl font-extrabold text-[#004e61] md:text-4xl">
            Built for Emergency Accuracy
          </h2>

          <p className="mb-8 text-base leading-relaxed text-[#3e4948]">
            Our platform bridges the gap between those in need and those who can
            help, ensuring no emergency goes untreated because of lack of funds.
          </p>

          <div className="space-y-4">
            {[
              "Direct-to-Hospital Transfers",
              "Zero Concealed Platform Fees",
              "24/7 Support for Critical Cases",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6cf8bb] text-sm text-black">
                  ✔
                </div>

                <span className="font-medium text-[#004e61]">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[540px]">
          <div className="overflow-hidden rounded-[2rem] shadow-2xl">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJthMJ0wgCR-s8W0azbqP3XwXEfOT0W7SsAomY01Zw4qW6haoQwgn1K-UguxLpTuVhFVpI0E2m1h4e788mnq9hfkTlSg7_sOyyeOT86jhnV9xEeaG0dN-CYnEPNNBOW8Irr9HeNV1SBKr8ucXRsMhj1mcGGzt0Z363XvFxlFMglQIrZGHnNCFFoOcQRt7AWC2JsBH94LUMMkbG8akTebHxmupxwBe1NRbo_HqMqEFZzehGAY21fud24amlpxppUIKLzopFQGn906dT"
              alt="Medical consultation"
              className="h-[260px] w-full object-cover sm:h-[320px] md:h-[380px] lg:h-[420px]"
            />
          </div>

          <div className="absolute -bottom-5 left-4 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur-md sm:left-6 sm:p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#6cf8bb] text-black">
                ✔
              </div>

              <div>
                <p className="font-bold text-[#004e61]">100% Verified</p>
                <p className="text-xs text-[#6e7979]">
                  Medical cases vetted daily
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-4xl px-4 sm:px-6">
        <div className="rounded-[1.8rem] bg-gradient-to-br from-[#004e61] to-[#006780] px-6 py-12 text-center text-white shadow-2xl md:px-10">
          <h2 className="mb-5 text-3xl font-extrabold md:text-4xl">
            Ready to save a life today?
          </h2>

          <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-white/90">
            Whether you are seeking help or looking to give back, MediFund.lk
            provides the most transparent platform for medical fundraising.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/start-campaign"
              className="rounded-2xl bg-[#6ffbbe] px-7 py-3 text-center font-bold text-[#002113] transition hover:scale-105"
            >
              Start a Campaign
            </Link>

            <Link
              to="/campaigns"
              className="rounded-2xl border border-white/20 bg-white/10 px-7 py-3 text-center font-bold backdrop-blur-md transition hover:bg-white/20"
            >
              Explore Campaigns
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
