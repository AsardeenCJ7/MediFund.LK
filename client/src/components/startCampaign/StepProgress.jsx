const steps = [
  "Patient",
  "Medical",
  "Fundraising",
  "Documents",
  "Contact",
  "Review",
];

export default function StepProgress({ currentStep }) {
  return (
    <div className="mb-10 overflow-x-auto">
      <div className="flex min-w-max items-center">
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const isActive = currentStep === stepNumber;
          const isCompleted = currentStep > stepNumber;

          return (
            <div key={label} className="flex items-center">
              <div className="flex flex-col items-center gap-2 px-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full font-bold transition ${
                    isCompleted
                      ? "bg-[#006c49] text-white"
                      : isActive
                        ? "bg-[#004e61] text-white ring-4 ring-[#004e61]/10"
                        : "bg-[#e0e3e5] text-[#6e7979]"
                  }`}
                >
                  {isCompleted ? "✓" : stepNumber}
                </div>

                <span
                  className={`text-xs font-bold ${
                    isActive || isCompleted
                      ? "text-[#004e61]"
                      : "text-[#6e7979]"
                  }`}
                >
                  {label}
                </span>
              </div>

              {index !== steps.length - 1 && (
                <div
                  className={`h-px w-12 ${
                    currentStep > stepNumber ? "bg-[#006c49]" : "bg-[#d8dadc]"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
