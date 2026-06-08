import { useState } from "react";

import StepProgress from "../components/startCampaign/StepProgress";
import ApplicationPreview from "../components/startCampaign/ApplicationPreview";
import GuidanceCard from "../components/startCampaign/GuidanceCard";

import { createCampaign } from "../api/campaignApi";
import { useAuth } from "../context/AuthContext";

import PatientStep from "../components/startCampaign/steps/PatientStep";
import MedicalStep from "../components/startCampaign/steps/MedicalStep";
import FundraisingStep from "../components/startCampaign/steps/FundraisingStep";
import DocumentsStep from "../components/startCampaign/steps/DocumentsStep";
import ContactStep from "../components/startCampaign/steps/ContactStep";
import ReviewStep from "../components/startCampaign/steps/ReviewStep";

export default function StartCampaign() {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const { token } = useAuth();

  const [formData, setFormData] = useState({
    patient: {},
    medical: {},
    fundraising: {},
    documents: {},
    contact: {},
  });

  const updateFormData = (section, values) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        ...values,
      },
    }));
  };

  const nextStep = () => {
    if (step < 6) setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  const submitCampaign = async () => {
    if (!token) {
      alert("Please login before submitting a campaign.");
      return;
    }

    try {
      setSubmitting(true);

      const data = await createCampaign(formData, token);

      alert(data.message || "Campaign submitted successfully");

      setFormData({
        patient: {},
        medical: {},
        fundraising: {},
        documents: {},
        contact: {},
      });

      setStep(1);
    } catch (error) {
      alert(error.message || "Campaign submit failed");
    } finally {
      setSubmitting(false);
    }
  };

  const stepProps = {
    formData,
    updateFormData,
    nextStep,
    prevStep,
    submitCampaign,
    submitting,
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <PatientStep {...stepProps} />;
      case 2:
        return <MedicalStep {...stepProps} />;
      case 3:
        return <FundraisingStep {...stepProps} />;
      case 4:
        return <DocumentsStep {...stepProps} />;
      case 5:
        return <ContactStep {...stepProps} />;
      case 6:
        return <ReviewStep {...stepProps} />;
      default:
        return <PatientStep {...stepProps} />;
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f9fb] px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10">
          <h1 className="mb-3 text-4xl font-extrabold text-[#004e61] md:text-5xl">
            Start a Medical Campaign
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#3e4948] md:text-lg">
            Fill in the details below to begin your journey toward recovery.
            MediFund will support you through every verification step.
          </p>
        </header>

        <StepProgress currentStep={step} />

        <ApplicationPreview formData={formData} currentStep={step} />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <section className="lg:col-span-8">{renderStep()}</section>

          <aside className="lg:col-span-4">
            <GuidanceCard currentStep={step} />
          </aside>
        </div>
      </div>
    </main>
  );
}