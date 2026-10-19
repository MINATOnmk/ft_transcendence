const avatarStyles = {
  blue: "bg-blue-100 text-blue-700",
  green: "bg-emerald-100 text-emerald-700",
  orange: "bg-orange-100 text-orange-700",
};

const statusStyles = {
  Confirmed: "bg-emerald-100 text-emerald-700",
  Pending: "bg-orange-100 text-orange-700",
};

export default function AppointmentCard({ initials, name, time, type, status, color }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5">
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${avatarStyles[color]}`}
      >
        {initials}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-semibold leading-tight text-[#0B1B3F]">{name}</p>
        <p className="text-[11px] text-slate-500">
          {time} · {type}
        </p>
      </div>
      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${statusStyles[status]}`}>
        {status}
      </span>
    </div>
  );
}