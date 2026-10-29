import type { LucideIcon } from "lucide-react";

type FeatureChip = {
  icon: LucideIcon;
  label: string;
};

export default function FeatureChip({ icon: Icon, label }: FeatureChip) {
  return (
    <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1B3F] shadow-sm">
      <Icon size={14} className="text-blue-600" />
      {label}
    </div>
  );
}
