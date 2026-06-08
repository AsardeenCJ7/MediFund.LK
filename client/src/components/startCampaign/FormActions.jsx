export default function FormActions({
  onBack,
  onNext,
  nextLabel = "Continue",
  showBack = true,
}) {
  return (
    <div className="mt-10 flex flex-col gap-4 border-t border-[#dbe4e6] pt-8 sm:flex-row sm:items-center sm:justify-between">
      {showBack ? (
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl px-6 py-3 font-bold text-[#004e61] transition hover:bg-[#f2f4f6]"
        >
          ← Back
        </button>
      ) : (
        <div />
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          className="rounded-xl border border-[#dbe4e6] px-6 py-3 font-bold text-[#004e61] transition hover:bg-[#f2f4f6]"
        >
          Save Draft
        </button>

        <button
          type="button"
          onClick={onNext}
          className="rounded-xl bg-[#004e61] px-8 py-3 font-bold text-white shadow-md transition hover:bg-[#006780]"
        >
          {nextLabel} →
        </button>
      </div>
    </div>
  );
}
