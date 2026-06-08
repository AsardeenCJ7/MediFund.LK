import FormActions from "../FormActions";

export default function PatientStep({ formData, updateFormData, nextStep }) {
  const data = formData.patient;

  const handleChange = (e) => {
    updateFormData("patient", {
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <h2 className="mb-8 text-2xl font-bold text-[#004e61]">
        Patient Information
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Input
          label="Full Name"
          name="fullName"
          value={data.fullName}
          onChange={handleChange}
          placeholder="As it appears on NIC or Passport"
          full
        />

        <Input
          label="Age"
          name="age"
          type="number"
          value={data.age}
          onChange={handleChange}
          placeholder="Years"
        />

        <Select
          label="Gender"
          name="gender"
          value={data.gender}
          onChange={handleChange}
          options={["Male", "Female", "Other"]}
        />

        <Input
          label="NIC / Passport Number"
          name="nic"
          value={data.nic}
          onChange={handleChange}
          placeholder="199012345678"
          full
        />

        <Textarea
          label="Current Residential Address"
          name="address"
          value={data.address}
          onChange={handleChange}
          placeholder="Full residential address"
          full
        />

        <Input
          label="City / District"
          name="city"
          value={data.city}
          onChange={handleChange}
          placeholder="Colombo"
        />

        <Input
          label="Contact Number"
          name="phone"
          value={data.phone}
          onChange={handleChange}
          placeholder="+94 7X XXX XXXX"
        />

        <Input
          label="Email Address"
          name="email"
          type="email"
          value={data.email}
          onChange={handleChange}
          placeholder="example@mail.com"
        />

        {/* <Select
          label="Relationship to Patient"
          name="relationship"
          value={data.relationship}
          onChange={handleChange}
          options={["Self", "Parent", "Spouse", "Child", "Guardian", "Other"]}
        /> */}
      </div>

      <FormActions
        showBack={false}
        onNext={nextStep}
        nextLabel="Continue to Medical Info"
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

function Textarea({ label, full, ...props }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label className="mb-2 block text-sm font-semibold text-[#3e4948]">
        {label}
      </label>
      <textarea
        {...props}
        value={props.value || ""}
        rows="3"
        className="w-full resize-none rounded-xl border-0 bg-[#f2f4f6] p-4 outline-none focus:ring-2 focus:ring-[#004e61]/20"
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
