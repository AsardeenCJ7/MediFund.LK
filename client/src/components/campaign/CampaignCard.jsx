

export default function CampaignCard({
  image,
  title,
  description,
  raised,
  goal,
  percentage,
}) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white transition-all duration-300 hover:-translate-y-2">
      <div className="relative h-64 overflow-hidden">
        <img
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          src={image}
          alt={title}
        />

        <div className="absolute top-4 left-4">
          <span className="flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#006c49] backdrop-blur">
            <span className="material-symbols-outlined text-xs">verified</span>
            Verified
          </span>
        </div>
      </div>

      <div className="p-8">
        <h3 className="font-headline mb-3 text-2xl font-bold leading-tight text-[#191c1e]">
          {title}
        </h3>

        <p className="mb-8 line-clamp-2 text-sm text-[#3e4948]">
          {description}
        </p>

        <div className="mb-8 space-y-2">
          <div className="flex justify-between text-sm font-bold text-[#004e61]">
            <span>{raised} raised</span>
            <span>{percentage}%</span>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-[#6cf8bb]">
            <div
              className="h-full rounded-full bg-linear-to-r from-[#006c49] to-[#4edea3]"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <div className="text-xs font-medium text-[#6e7979]">Goal: {goal}</div>
        </div>

        <button className="w-full rounded-xl bg-[#004e61] py-4 font-bold text-white transition-all hover:bg-[#006780]">
          Donate Now
        </button>
      </div>
    </div>
  );
}
