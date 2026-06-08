export default function CampaignForm() {
  return (
    <form className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-xl">
      <h1 className="mb-6 text-3xl font-extrabold text-[#004e61]">
        Start a Medical Campaign
      </h1>

      <input
        className="mb-4 w-full rounded-xl bg-[#e0e3e5] p-4"
        placeholder="Patient Name"
      />
      <input
        className="mb-4 w-full rounded-xl bg-[#e0e3e5] p-4"
        placeholder="Medical Condition"
      />
      <input
        className="mb-4 w-full rounded-xl bg-[#e0e3e5] p-4"
        placeholder="Hospital Name"
      />
      <input
        className="mb-4 w-full rounded-xl bg-[#e0e3e5] p-4"
        placeholder="Goal Amount"
        type="number"
      />

      <textarea
        className="mb-4 h-32 w-full rounded-xl bg-[#e0e3e5] p-4"
        placeholder="Explain patient medical situation"
      />

      <input className="mb-6 w-full rounded-xl bg-[#e0e3e5] p-4" type="file" />

      <button className="w-full rounded-xl bg-[#004e61] py-4 font-bold text-white transition hover:bg-[#006b84]">
        Submit Campaign
      </button>
    </form>
  );
}
