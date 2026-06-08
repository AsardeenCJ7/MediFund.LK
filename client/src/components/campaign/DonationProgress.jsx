export default function DonationProgress({ raised, goal }) {
  const percent = Math.min(Math.round((raised / goal) * 100), 100);

  return (
    <div className="mt-6">
      <div className="mb-2 flex justify-between text-sm font-bold text-[#004e61]">
        <span>LKR {raised.toLocaleString()} raised</span>
        <span>{percent}%</span>
      </div>

      <div className="h-3 w-full overflow-hidden rounded-full bg-[#d7f8ec]">
        <div
          className="h-full rounded-full bg-[#006c49]"
          style={{ width: `${percent}%` }}
        />
      </div>

      <p className="mt-2 text-sm text-[#6e7979]">
        Goal: LKR {goal.toLocaleString()}
      </p>
    </div>
  );
}
