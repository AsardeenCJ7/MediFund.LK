import { useState } from "react";
import FormActions from "../FormActions";

export default function ReviewStep({ formData, prevStep }) {
  const [submitted, setSubmitted] = useState(false);

  const patient = formData.patient || {};
  const medical = formData.medical || {};
  const fundraising = formData.fundraising || {};
  const documents = formData.documents || {};
  const contact = formData.contact || {};

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <h2 className="mb-3 text-2xl font-bold text-[#004e61]">Final Review</h2>

      <p className="mb-8 text-[#3e4948]">
        Please review the information before submitting your campaign for
        verification.
      </p>

      {submitted && (
        <div className="mb-8 rounded-2xl bg-[#6cf8bb] p-5 font-bold text-[#002113]">
          Campaign submitted for verification successfully.
        </div>
      )}

      <div className="space-y-6">
        <ReviewSection title="Patient Identity">
          <ReviewItem label="Full Name" value={patient.fullName} />
          <ReviewItem label="Age" value={patient.age} />
          <ReviewItem label="Gender" value={patient.gender} />
          <ReviewItem label="NIC / Passport" value={patient.nic} />
          <ReviewItem label="City" value={patient.city} />
          <ReviewItem label="Phone" value={patient.phone} />
        </ReviewSection>

        <ReviewSection title="Medical Case">
          <ReviewItem label="Condition" value={medical.condition} />
          <ReviewItem label="Category" value={medical.category} />
          <ReviewItem label="Treatment" value={medical.treatment} />
          <ReviewItem label="Urgency" value={medical.urgency} />
          <ReviewItem label="Hospital" value={medical.hospital} />
          <ReviewItem label="Doctor" value={medical.doctor} />
        </ReviewSection>

        <ReviewSection title="Fundraising">
          <ReviewItem label="Campaign Title" value={fundraising.title} />
          <ReviewItem
            label="Target Amount"
            value={
              fundraising.targetAmount ? `LKR ${fundraising.targetAmount}` : ""
            }
          />
          <ReviewItem
            label="Amount Collected"
            value={
              fundraising.collectedAmount
                ? `LKR ${fundraising.collectedAmount}`
                : ""
            }
          />
          <ReviewItem label="Deadline" value={fundraising.deadline} />
        </ReviewSection>

        <ReviewSection title="Documents">
          <ReviewItem label="Patient Photo" value={documents.patientPhoto} />
          <ReviewItem label="Medical Report" value={documents.medicalReport} />
          <ReviewItem label="Doctor Letter" value={documents.doctorLetter} />
          <ReviewItem
            label="Hospital Estimate"
            value={documents.hospitalEstimate}
          />
          <ReviewItem
            label="Identity Document"
            value={documents.identityDocument}
          />
        </ReviewSection>

        <ReviewSection title="Contact & Bank">
          <ReviewItem label="Owner Name" value={contact.ownerName} />
          <ReviewItem label="Owner Email" value={contact.ownerEmail} />
          <ReviewItem label="Owner Phone" value={contact.ownerPhone} />
          <ReviewItem label="Bank Name" value={contact.bankName} />
          <ReviewItem label="Branch" value={contact.branch} />
          <ReviewItem label="Account Number" value={contact.accountNumber} />
        </ReviewSection>
      </div>

      <div className="mt-8 space-y-4 rounded-2xl bg-[#f2f4f6] p-5">
        <label className="flex gap-3 text-sm text-[#3e4948]">
          <input type="checkbox" className="mt-1" />I confirm that all medical
          and personal information provided is true and accurate.
        </label>

        <label className="flex gap-3 text-sm text-[#3e4948]">
          <input type="checkbox" className="mt-1" />I have obtained permission
          from the patient or legal guardian.
        </label>

        <label className="flex gap-3 text-sm text-[#3e4948]">
          <input type="checkbox" className="mt-1" />I agree to MediFund.lk
          verification policies.
        </label>
      </div>

      <FormActions
        onBack={prevStep}
        onNext={handleSubmit}
        nextLabel={submitted ? "Submitted" : "Submit for Verification"}
      />
    </div>
  );
}

function ReviewSection({ title, children }) {
  return (
    <section className="rounded-2xl bg-[#f7f9fb] p-5">
      <h3 className="mb-4 text-lg font-bold text-[#004e61]">{title}</h3>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{children}</div>
    </section>
  );
}

function ReviewItem({ label, value }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-[#6e7979]">
        {label}
      </p>
      <p className="mt-1 font-semibold text-[#191c1e]">
        {value || "Not provided"}
      </p>
    </div>
  );
}
