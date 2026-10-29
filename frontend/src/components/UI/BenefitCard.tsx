import type { LucideIcon } from "lucide-react";

// const iconStyles = {
//   blue: "bg-blue-100 text-blue-600",
//   green: "bg-emerald-100 text-emerald-600",
//   orange: "bg-orange-100 text-orange-600",
// };

const iconStyles: string[] = [
  "bg-blue-100 text-blue-600",
  "bg-emerald-100 text-emerald-600",
  "bg-orange-100 text-orange-600",
];

type BenefitCardType = {
  index : number,
  icon: LucideIcon;
  color: string;
  title: string;
  description : string
};

export default function BenefitCard({ icon: Icon, title, description, index } : BenefitCardType) {
  return (
    <div className="flex items-start gap-4 rounded-2xl bg-white p-4 shadow-[0_8px_24px_-14px_rgba(30,90,200,0.3)]">
      <div
        className={`flex h-8.25 w-8.25 shrink-0 items-center justify-center rounded-xl ${iconStyles[index]}`}
      >
        <Icon size={17} />
      </div>
      <div>
        <h3 className="text-sm font-semibold text-[#0B1B3F]">{title}</h3>
        <p className="mt-0.5 text-xs leading-[1.4] text-slate-500">{description}</p>
      </div>
    </div>
  );
}
