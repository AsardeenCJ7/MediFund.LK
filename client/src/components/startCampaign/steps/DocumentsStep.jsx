import { useState } from "react";
import FormActions from "../FormActions";
import { uploadFile } from "../../../api/campaignApi";
import { useAuth } from "../../../context/AuthContext";

export default function DocumentsStep({
  formData,
  updateFormData,
  nextStep,
  prevStep,
}) {
  const data = formData.documents || {};
  const { token } = useAuth();
  const [uploading, setUploading] = useState({});

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fieldName = e.target.name;
    setUploading((prev) => ({ ...prev, [fieldName]: true }));

    try {
      const res = await uploadFile(file, token);
      updateFormData("documents", {
        ...data,
        [fieldName]: res.url, // Store the uploaded file URL (e.g. /uploads/...)
      });
    } catch (err) {
      alert(err.message || "Failed to upload file. Please try again.");
    } finally {
      setUploading((prev) => ({ ...prev, [fieldName]: false }));
    }
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <h2 className="mb-3 text-2xl font-bold text-[#004e61]">
        Verification Documents
      </h2>

      <p className="mb-8 text-[#3e4948]">
        Upload medical and legal documents for campaign verification.
      </p>

      <div className="space-y-6">
        <UploadBox
          label="Patient Photo"
          name="patientPhoto"
          value={data.patientPhoto}
          onChange={handleFileChange}
          uploading={uploading.patientPhoto}
          accept="image/*"
          large
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <UploadBox
            label="Medical Report"
            name="medicalReport"
            value={data.medicalReport}
            onChange={handleFileChange}
            uploading={uploading.medicalReport}
          />

          <UploadBox
            label="Doctor Letter"
            name="doctorLetter"
            value={data.doctorLetter}
            onChange={handleFileChange}
            uploading={uploading.doctorLetter}
          />

          <UploadBox
            label="Hospital Estimate"
            name="hospitalEstimate"
            value={data.hospitalEstimate}
            onChange={handleFileChange}
            uploading={uploading.hospitalEstimate}
          />

          <UploadBox
            label="NIC / Identity Document"
            name="identityDocument"
            value={data.identityDocument}
            onChange={handleFileChange}
            uploading={uploading.identityDocument}
          />
        </div>

        <div className="rounded-2xl border-l-4 border-[#004e61] bg-[#f2f4f6] p-5">
          <p className="text-sm leading-relaxed text-[#3e4948]">
            <strong className="block text-[#004e61]">
              Important Submission Details
            </strong>
            Accepted formats: JPG, PNG, PDF. Max file size 10MB. Make sure all
            document text is clear and readable.
          </p>
        </div>
      </div>

      <FormActions
        onBack={prevStep}
        onNext={nextStep}
        nextLabel="Continue to Contact"
      />
    </div>
  );
}

function UploadBox({
  label,
  name,
  value,
  onChange,
  uploading,
  accept = ".pdf,.jpg,.png",
  large,
}) {
  const displayFilename = value ? value.split("/").pop() : "";

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#3e4948]">
        {label}
      </label>

      <label
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#bec9c8] bg-[#f7f9fb] p-6 text-center transition hover:border-[#004e61] hover:bg-[#f2f4f6] ${
          large ? "min-h-[180px]" : "min-h-[150px]"
        }`}
      >
        <input
          type="file"
          name={name}
          accept={accept}
          onChange={onChange}
          disabled={uploading}
          className="hidden"
        />

        <span className="mb-2 text-3xl text-black">
          {uploading ? "⏳" : "＋"}
        </span>

        <p className="font-bold text-[#004e61]">
          {uploading ? "Uploading..." : (displayFilename || "Click to upload")}
        </p>

        <p className="mt-1 text-xs text-[#6e7979]">JPG, PNG or PDF accepted</p>
      </label>
    </div>
  );
}
