import FormActions from "../FormActions";

export default function FundraisingStep({
  formData,
  updateFormData,
  nextStep,
  prevStep,
}) {
  const data = formData.fundraising || {};

  const handleChange = (e) => {
    updateFormData("fundraising", {
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <h2 className="mb-3 text-2xl font-bold text-[#004e61]">
        Fundraising Details
      </h2>

      <p className="mb-8 text-[#3e4948]">
        Clearly define your financial goal and how the funds will be used.
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Input
          label="Campaign Title"
          name="title"
          value={data.title}
          onChange={handleChange}
          placeholder="Support for Baby Amara's Heart Surgery"
          full
        />

        <Input
          label="Target Amount (LKR)"
          name="targetAmount"
          type="number"
          value={data.targetAmount}
          onChange={handleChange}
          placeholder="4500000"
        />

        <Input
          label="Amount Already Collected"
          name="collectedAmount"
          type="number"
          value={data.collectedAmount}
          onChange={handleChange}
          placeholder="0"
        />

        <Input
          label="Required Deadline"
          name="deadline"
          type="date"
          value={data.deadline}
          onChange={handleChange}
        />

        <Textarea
          label="Short Campaign Description"
          name="shortDescription"
          value={data.shortDescription}
          onChange={handleChange}
          placeholder="Summarize the medical emergency..."
          full
        />

        <Textarea
          label="Detailed Fund Usage"
          name="fundUsage"
          value={data.fundUsage}
          onChange={handleChange}
          placeholder="Hospital bill, medicine, surgery, ICU charges..."
          rows={5}
          full
        />
      </div>

      <FormActions
        onBack={prevStep}
        onNext={nextStep}
        nextLabel="Continue to Documents"
      />
    </div>
  );
}

function Input({ label, full, ...props }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label className="mb-2 block text-sm font-semibold text-[#3e4948]">
        {label}
      </label>
      <input
        {...props}
        value={props.value || ""}
        className="w-full rounded-xl border-0 bg-[#f2f4f6] p-4 outline-none focus:ring-2 focus:ring-[#004e61]/20"
      />
    </div>
  );
}

function Textarea({ label, full, rows = 3, ...props }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label className="mb-2 block text-sm font-semibold text-[#3e4948]">
        {label}
      </label>
      <textarea
        {...props}
        rows={rows}
        value={props.value || ""}
        className="w-full resize-none rounded-xl border-0 bg-[#f2f4f6] p-4 outline-none focus:ring-2 focus:ring-[#004e61]/20"
      />
    </div>
  );
}
