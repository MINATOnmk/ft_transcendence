import { Button } from "@/components/ui/button";
import {
  Activity,
  Bell,
  BriefcaseMedical,
  ClipboardClock,
  Hospital,
  Plus,
  User,
  Users,
} from "lucide-react";

export default function Overview() {
  return (
    <>
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-extrabold">Overview</h2>
          <p className="text-sm text-[#5B6B80]">
            Manage every clinic on the platform.
          </p>
        </div>
        <div className="lg:flex gap-4 hidden">
          <div className="h-11 w-11 rounded-[14px] bg-white border border-[#E2E8F0] flex justify-center items-center">
            <Bell size={18} className="text-[#475569]" />
          </div>
          <Button className="h-11 px-4.5 rounded-[14px] text-sm bg-[#1D6BF3] transition-colors hover:bg-blue-700 "><Plus /> Add clinic admin</Button>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="bg-white p-4 rounded-[12px] border border-[#EEF2F8] ">
          <div className="w-9 h-9 bg-[#DBE8FD] flex justify-center items-center rounded-[11px]">
            <Hospital size={16} className="text-[#1D4ED8]" />
          </div>
          <p className="text-[12px] mt-2.5 text-[#5B6B80]">Total clinics</p>
          <p className="font-extrabold text-2xl">48</p>
        </div>
        <div className="bg-white p-4 rounded-[12px] border border-[#EEF2F8] ">
          <div className="w-9 h-9 bg-[#D1FAE5] flex justify-center items-center rounded-[11px]">
            <Users size={16} className="text-[#047857]" />
          </div>
          <p className="text-[12px] mt-2.5 text-[#5B6B80]">Total clinics</p>
          <p className="font-extrabold text-2xl">48</p>
        </div>
        <div className="bg-white p-4 rounded-[12px] border border-[#EEF2F8] ">
          <div className="w-9 h-9 bg-[#EDE9FE] flex justify-center items-center rounded-[11px]">
            <Activity size={16} className="text-[#6D28D9]" />
          </div>
          <p className="text-[12px] mt-2.5 text-[#5B6B80]">Total clinics</p>
          <p className="font-extrabold text-2xl">48</p>
        </div>
        <div className="bg-white p-4 rounded-[12px] border border-[#EEF2F8] ">
          <div className="w-9 h-9 bg-[#FFEDD5] flex justify-center items-center rounded-[11px]">
            <ClipboardClock size={16} className="text-[#C2410C]" />
          </div>
          <p className="text-[12px] mt-2.5 text-[#5B6B80]">
            Appointments today
          </p>
          <p className="font-extrabold text-2xl">48</p>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex justify-between">
          <h4 className="text-[16px] font-bold text-[#0B1B3F]">
            Recent clinic admins
          </h4>
          <button className="text-[13px] text-[#1D6BF3] font-semibold">
            view all
          </button>
        </div>
        <div className="mt-4">
          <div className="mb-3 h-16 rounded-[18px] bg-white border border-[#EEF2F8] py-3 px-3.5 flex justify-between items-center">
            <div className="w-10 h-10 rounded-full bg-[#DBE8FD] text-[12px] flex justify-center items-center font-bold text-[#1D4ED8]">
              AK
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-sm text-[#0B1B3F]">Amine k.</p>
              <p className="text-[12px] text-[#5B6B80]">Atlas Medical Center</p>
            </div>
            <div className="text-[11px] px-2.5 py-0.75 text-[#166534] bg-[#DCFCE7] rounded-full">
              Active
            </div>
          </div>
          <div className="mb-3 h-16 rounded-[18px] bg-white border border-[#EEF2F8] py-3 px-3.5 flex justify-between items-center">
            <div className="w-10 h-10 rounded-full bg-[#DBE8FD] text-[12px] flex justify-center items-center font-bold text-[#1D4ED8]">
              AK
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-sm text-[#0B1B3F]">Amine k.</p>
              <p className="text-[12px] text-[#5B6B80]">Atlas Medical Center</p>
            </div>
            <div className="text-[11px] px-2.5 py-0.75 text-[#166534] bg-[#DCFCE7] rounded-full">
              Active
            </div>
          </div>
          <div className="mb-3 h-16 rounded-[18px] bg-white border border-[#EEF2F8] py-3 px-3.5 flex justify-between items-center">
            <div className="w-10 h-10 rounded-full bg-[#DBE8FD] text-[12px] flex justify-center items-center font-bold text-[#1D4ED8]">
              AK
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-sm text-[#0B1B3F]">Amine k.</p>
              <p className="text-[12px] text-[#5B6B80]">Atlas Medical Center</p>
            </div>
            <div className="text-[11px] px-2.5 py-0.75 text-[#166534] bg-[#DCFCE7] rounded-full">
              Active
            </div>
          </div>
          <div className="mb-3 h-16 rounded-[18px] bg-white border border-[#EEF2F8] py-3 px-3.5 flex justify-between items-center">
            <div className="w-10 h-10 rounded-full bg-[#DBE8FD] text-[12px] flex justify-center items-center font-bold text-[#1D4ED8]">
              AK
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-sm text-[#0B1B3F]">Amine k.</p>
              <p className="text-[12px] text-[#5B6B80]">Atlas Medical Center</p>
            </div>
            <div className="text-[11px] px-2.5 py-0.75 text-[#166534] bg-[#DCFCE7] rounded-full">
              Active
            </div>
          </div>
          <div className="mb-3 h-16 rounded-[18px] bg-white border border-[#EEF2F8] py-3 px-3.5 flex justify-between items-center">
            <div className="w-10 h-10 rounded-full bg-[#DBE8FD] text-[12px] flex justify-center items-center font-bold text-[#1D4ED8]">
              AK
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-sm text-[#0B1B3F]">Amine k.</p>
              <p className="text-[12px] text-[#5B6B80]">Atlas Medical Center</p>
            </div>
            <div className="text-[11px] px-2.5 py-0.75 text-[#166534] bg-[#DCFCE7] rounded-full">
              Active
            </div>
          </div>
          <div className="mb-3 h-16 rounded-[18px] bg-white border border-[#EEF2F8] py-3 px-3.5 flex justify-between items-center">
            <div className="w-10 h-10 rounded-full bg-[#DBE8FD] text-[12px] flex justify-center items-center font-bold text-[#1D4ED8]">
              AK
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-sm text-[#0B1B3F]">Amine k.</p>
              <p className="text-[12px] text-[#5B6B80]">Atlas Medical Center</p>
            </div>
            <div className="text-[11px] px-2.5 py-0.75 text-[#166534] bg-[#DCFCE7] rounded-full">
              Active
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
