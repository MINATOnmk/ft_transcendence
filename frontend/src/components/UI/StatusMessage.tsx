const tones = {
  blue: "bg-blue-100 text-blue-600",
  green: "bg-emerald-100 text-emerald-600",
  orange: "bg-orange-100 text-orange-600",
};

export default function StatusMessage({ icon: Icon, tone = "blue", title, children, action }) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-7 text-center shadow-[0_10px_36px_-14px_rgba(30,90,200,0.18)]">
      <div
        className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${tones[tone]}`}
      >
        <Icon size={24} />
      </div>
      <h2 className="mt-4 text-xl font-bold text-[#0B1B3F]">{title}</h2>
      <div className="mt-2 text-sm leading-relaxed text-slate-500">{children}</div>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
