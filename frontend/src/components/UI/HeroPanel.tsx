import { CalendarDays, Users, ShieldCheck } from "lucide-react";
import AppointmentCard from "./AppointmentCard";
import FeatureChip from "./FeatureChip";

const appointments = [
  { initials: "SM", name: "Sarah M.", time: "09:30", type: "General check-up", status: "Confirmed", color: "blue" },
  { initials: "AK", name: "Amine K.", time: "10:15", type: "Follow-up", status: "Confirmed", color: "green" },
  { initials: "LB", name: "Leila B.", time: "11:00", type: "Consultation", status: "Pending", color: "orange" },
];

export default function HeroPanel() {
  return (
    <aside className="hidden rounded-[32px] bg-[#E8F0FD] p-9 lg:block">
      <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-blue-900/70">
        Modern clinic management
      </p>
      <h2 className="mt-2 text-[28px] font-extrabold leading-[1.15] tracking-tight text-[#0B1B3F]">
        Simplify Healthcare for <span className="text-blue-600">Everyone</span>
      </h2>

      <div className="mt-6 rounded-3xl bg-white p-4 shadow-[0_16px_40px_-18px_rgba(30,90,200,0.25)]">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#0B1B3F]">Today's appointments</h3>
          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-600">
            Oct 10
          </span>
        </div>
        <div className="space-y-2.5">
          {appointments.map((a) => (
            <AppointmentCard key={a.name} {...a} />
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <FeatureChip icon={CalendarDays} label="Online Booking" />
        <FeatureChip icon={Users} label="Patient Management" />
        <FeatureChip icon={ShieldCheck} label="Secure & Reliable" />
      </div>
    </aside>
  );
}