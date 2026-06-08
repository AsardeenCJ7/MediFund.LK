import FormActions from "../FormActions";

export default function MedicalStep({
  formData,
  updateFormData,
  nextStep,
  prevStep,
}) {
  const data = formData.medical;

  const handleChange = (e) => {
    updateFormData("medical", {
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <h2 className="mb-3 text-2xl font-bold text-[#004e61]">
        Medical Information
      </h2>

      <p className="mb-8 text-[#3e4948]">
        Provide detailed clinical information about the patient’s condition.
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Input
          label="Medical Condition / Diagnosis"
          name="condition"
          value={data.condition}
          onChange={handleChange}
          placeholder="Stage III Kidney Disease"
        />

        <Select
          label="Disease Category"
          name="category"
          value={data.category}
          onChange={handleChange}
          options={[
            "Cancer",
            "Kidney Disease",
            "Cardiovascular",
            "Neurological",
            "Emergency Relief",
            "Pediatric Surgery",
            "Other",
          ]}
        />

        <Select
          label="Treatment Type"
          name="treatment"
          value={data.treatment}
          onChange={handleChange}
          options={[
            "Surgery",
            "Chemotherapy",
            "Radiotherapy",
            "Dialysis",
            "Organ Transplant",
            "Long-term Medication",
          ]}
        />

        <Select
          label="Urgency Level"
          name="urgency"
          value={data.urgency}
          onChange={handleChange}
          options={["Emergency", "Urgent", "Normal"]}
        />

        <Input
          label="Hospital Name"
          name="hospital"
          value={data.hospital}
          onChange={handleChange}
          placeholder="National Hospital, Colombo"
        />

        <Input
          label="Doctor / Consultant Name"
          name="doctor"
          value={data.doctor}
          onChange={handleChange}
          placeholder="Dr. Firstname Lastname"
        />

        <Input
          label="Treatment Start Date"
          name="startDate"
          type="date"
          value={data.startDate}
          onChange={handleChange}
        />

        <Input
          label="Expected End Date"
          name="endDate"
          type="date"
          value={data.endDate}
          onChange={handleChange}
        />

        <Textarea
          label="Medical Summary / Patient Story"
          name="summary"
          value={data.summary}
          onChange={handleChange}
          placeholder="Explain the patient story and medical urgency..."
          full
        />
      </div>

      <FormActions
        onBack={prevStep}
        onNext={nextStep}
        nextLabel="Continue to Fundraising"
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

function Select({ label, options, ...props }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#3e4948]">
        {label}
      </label>
      <select
        {...props}
        value={props.value || ""}
        className="w-full rounded-xl border-0 bg-[#f2f4f6] p-4 outline-none focus:ring-2 focus:ring-[#004e61]/20"
      >
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}

function Textarea({ label, full, ...props }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label className="mb-2 block text-sm font-semibold text-[#3e4948]">
        {label}
      </label>
      <textarea
        {...props}
        value={props.value || ""}
        rows="6"
        className="w-full resize-none rounded-xl border-0 bg-[#f2f4f6] p-4 outline-none focus:ring-2 focus:ring-[#004e61]/20"
      />
    </div>
  );
}
