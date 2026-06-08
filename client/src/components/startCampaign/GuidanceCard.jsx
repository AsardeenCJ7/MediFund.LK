const content = {
  1: {
    title: "What happens next?",
    points: [
      "Complete all patient details accurately.",
      "Medical information will be verified later.",
      "Campaign approval depends on complete documents.",
    ],
  },
  2: {
    title: "Medical verification tips",
    points: [
      "Use the exact diagnosis from the hospital report.",
      "Mention the hospital and consultant clearly.",
      "Explain the urgency honestly.",
    ],
  },
  3: {
    title: "Fundraising tips",
    points: [
      "Use a clear campaign title.",
      "Break down the medical costs.",
      "Set a realistic target and deadline.",
    ],
  },
  4: {
    title: "Document checklist",
    points: [
      "Upload clear readable files.",
      "Medical reports must show dates.",
      "NIC and hospital estimates should be visible.",
    ],
  },
  5: {
    title: "Why we verify",
    points: [
      "Protects donors and patients.",
      "Ensures funds reach the correct account.",
      "Speeds up campaign approval.",
    ],
  },
  6: {
    title: "Final review",
    points: [
      "Check all details before submission.",
      "Confirm patient consent.",
      "Submit only truthful information.",
    ],
  },
};

export default function GuidanceCard({ currentStep }) {
  const data = content[currentStep];

  return (
    <div className="sticky top-28 space-y-6">
      <div className="rounded-3xl bg-[#004e61] p-7 text-white shadow-xl">
        <h3 className="mb-5 text-2xl font-bold">{data.title}</h3>

        <ul className="space-y-4">
          {data.points.map((point) => (
            <li key={point} className="flex gap-3 text-sm leading-relaxed">
              <span className="font-bold text-[#6ffbbe]">✓</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h4 className="mb-3 font-bold text-[#004e61]">Secure Processing</h4>
        <p className="text-sm leading-relaxed text-[#3e4948]">
          Your personal and medical data is handled securely and used only for
          verification.
        </p>
      </div>
    </div>
  );
}
