import { User, Users } from "lucide-react";
import BenefitCard from "./BenefitCard";

const benefits = [
  {
    index : 0,
    icon: User,
    color: "blue",
    title: "For Patients",
    description: "Book appointments online, view medical history and receive reminders.",
  },
  {
    index : 1,
    icon: User,
    color: "green",
    title: "For Doctors",
    description: "Manage your schedule, access patient records and reduce paperwork.",
  },
  {
    index : 2,
    icon: Users,
    color: "orange",
    title: "For Clinic Admins",
    description: "Manage staff and clinics, track appointments and generate reports.",
  },
];

export default function BenefitsPanel() {
  return (
    <aside className="hidden flex-col justify-center self-stretch rounded-[32px] bg-[#E8F0FD] my-auto h-172.5 p-9 lg:flex">
      <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-blue-900/70">
        Why choose us
      </p>
      <h2 className="mt-2 text-[28px] font-extrabold leading-tight tracking-tight text-[#0B1B3F]">
        Benefits for <span className="text-blue-600">Everyone</span>
      </h2>
      <p className="mt-2 max-w-[320px] text-[13px] leading-relaxed text-slate-500">
        Join clinics that already trust ClinicFlow to manage their practice.
      </p>

      <div className="mt-6 max-w-88 space-y-3">
        {benefits.map((b) => (
          <BenefitCard key={b.title} {...b} />
        ))}
      </div>
    </aside>
  );
}