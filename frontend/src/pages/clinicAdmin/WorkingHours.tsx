import { LuSave } from "react-icons/lu";
import { ButtonBlue } from "../../components/UI/Button";
import { Toggle } from "../../components/UI/Toggle";
import { TimeInput } from "../../components/UI/TimeInput";
import { useState } from "react";

export default function WorkingHours() {
  const [startTime, setStartTime] = useState("09:00");
//   const [endTime, setEndTime] = useState("17:00");

  return (
    <>
      <div className="p-3 sm:p-5 flex flex-col justify-between items-center gap-10">
        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:flex-row lg:items-center">
          <div className="flex min-w-0 flex-col items-start justify-start gap-1.5 sm:gap-2">
            <h1 className="text-3xl font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Working <span className="text-[#1a6cff]">hours</span>
            </h1>
            <p className="w-full text-sm text-slate-500 sm:text-base">
              Set when the clinic is open and when each employee works. Patients
              can only book inside these hours.
            </p>
          </div>
          <div>
            <ButtonBlue text="Save Changes" action={() => {}} Icon={LuSave} />
          </div>
        </div>

        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="w-full">
            <h2 className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
              clinic <span className="text-[#1a6cff]">working hours</span>
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              The default week. Employees can only work inside these hours.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="w-full">
            <h2 className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
              Employee <span className="text-[#1a6cff]">schedules</span>
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Pick an employee to set their weekly hours and time off. Doctors'
              hours decide which slots patients can book.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="w-full">
            <h2 className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
              Week <span className="text-[#1a6cff]">at a glance</span>
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Who works when. Amber cells fall outside the clinic's opening
              hours.
            </p>
          </div>
          <div className="w-full">
            <Toggle /> <p>Monday</p>{" "}
            <TimeInput
              id="start-time"
              label="Start time"
              value={startTime}
              setValue={setStartTime}
              required
            />
          </div>
        </div>
      </div>
    </>
  );
}
