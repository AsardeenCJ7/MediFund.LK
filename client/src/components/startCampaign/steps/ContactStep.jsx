import FormActions from "../FormActions";

export default function ContactStep({
  formData,
  updateFormData,
  nextStep,
  prevStep,
}) {
  const data = formData.contact || {};

  const handleChange = (e) => {
    updateFormData("contact", {
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <h2 className="mb-3 text-2xl font-bold text-[#004e61]">
        Contact & Verification
      </h2>

      <p className="mb-8 text-[#3e4948]">
        Provide owner, bank, and institution contact details for verification.
      </p>

      <div className="space-y-8">
        <Section title="Campaign Owner Details">
          <Input
            label="Full Name"
            name="ownerName"
            value={data.ownerName}
            onChange={handleChange}
            placeholder="As per National ID"
          />

          <Input
            label="Email Address"
            name="ownerEmail"
            type="email"
            value={data.ownerEmail}
            onChange={handleChange}
            placeholder="example@mail.com"
          />

          <Input
            label="Phone Number"
            name="ownerPhone"
            value={data.ownerPhone}
            onChange={handleChange}
            placeholder="+94 77 XXX XXXX"
          />

          <Input
            label="WhatsApp Number"
            name="whatsapp"
            value={data.whatsapp}
            onChange={handleChange}
            placeholder="+94 77 XXX XXXX"
          />
        </Section>

        <Section title="Bank Account for Fund Transfer">
          <Input
            label="Account Holder Name"
            name="accountHolder"
            value={data.accountHolder}
            onChange={handleChange}
            placeholder="Full name as appears in bank book"
            full
          />

          <Input
            label="Bank Name"
            name="bankName"
            value={data.bankName}
            onChange={handleChange}
            placeholder="Bank of Ceylon"
          />

          <Input
            label="Branch"
            name="branch"
            value={data.branch}
            onChange={handleChange}
            placeholder="Kandy Main"
          />

          <Input
            label="Account Number"
            name="accountNumber"
            value={data.accountNumber}
            onChange={handleChange}
            placeholder="XXXX XXXX XXXX"
            full
          />
        </Section>

        <Section title="Medical / NGO Contact">
          <Input
            label="Hospital / NGO Contact Person"
            name="institutionPerson"
            value={data.institutionPerson}
            onChange={handleChange}
            placeholder="Doctor or admin officer name"
          />

          <Input
            label="Institution Phone Number"
            name="institutionPhone"
            value={data.institutionPhone}
            onChange={handleChange}
            placeholder="Official contact number"
          />
        </Section>
      </div>

      <FormActions
        onBack={prevStep}
        onNext={nextStep}
        nextLabel="Continue to Review"
      />
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="rounded-2xl bg-[#f7f9fb] p-5">
      <h3 className="mb-5 text-lg font-bold text-[#004e61]">{title}</h3>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">{children}</div>
    </section>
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
        className="w-full rounded-xl border-0 bg-white p-4 outline-none focus:ring-2 focus:ring-[#004e61]/20"
      />
    </div>
  );
}
