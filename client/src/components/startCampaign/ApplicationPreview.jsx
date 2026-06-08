export default function ApplicationPreview({ formData }) {
  const hasData =
    formData.patient.fullName ||
    formData.medical.condition ||
    formData.fundraising.targetAmount ||
    formData.contact.ownerName;

  if (!hasData) return null;

  return (
    <section className="mb-10 rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-xl font-bold text-[#004e61]">
        Application Summary
      </h2>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {formData.patient.fullName && (
          <PreviewItem label="Patient" value={formData.patient.fullName} />
        )}

        {formData.medical.condition && (
          <PreviewItem label="Condition" value={formData.medical.condition} />
        )}

        {formData.fundraising.targetAmount && (
          <PreviewItem
            label="Target Amount"
            value={`LKR ${formData.fundraising.targetAmount}`}
          />
        )}

        {formData.contact.ownerName && (
          <PreviewItem label="Owner" value={formData.contact.ownerName} />
        )}
      </div>
    </section>
  );
}

function PreviewItem({ label, value }) {
  return (
    <div className="rounded-2xl bg-[#f2f4f6] p-4">
      <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#6e7979]">
        {label}
      </p>
      <p className="font-bold text-[#004e61]">{value}</p>
    </div>
  );
}
