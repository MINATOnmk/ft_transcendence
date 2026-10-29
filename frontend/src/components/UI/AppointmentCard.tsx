
const avatarStyles = [
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-orange-100 text-orange-700",
];

const statusStyles = [
  "bg-emerald-100 text-emerald-700",
  "bg-orange-100 text-orange-700",
];

type AppointmentsFields = {
  initials: string
  name : string,
  time : string,
  type : string,
  status : string,
  index : number
}

export default function AppointmentCard({
  initials,
  name,
  time,
  type,
  status,
  index
}: AppointmentsFields) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5">
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${avatarStyles[index]}`}
      >
        {initials}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-semibold leading-tight text-[#0B1B3F]">
          {name}
        </p>
        <p className="text-[11px] text-slate-500">
          {time} · {type}
        </p>
      </div>
      <span
        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${statusStyles[(status == "Confirmed" ? 0 : 1)]}`}
      >
        {status}
      </span>
    </div>
  );
}