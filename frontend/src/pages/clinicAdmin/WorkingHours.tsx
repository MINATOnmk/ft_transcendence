import { LuSave } from "react-icons/lu";
import { ButtonBlue } from "../../components/UI/Button";
import { Toggle } from "../../components/UI/Toggle";
import { TimeInput } from "../../components/UI/TimeInput";
import { useState } from "react";

type DayHours = {
  day: string;
  startTime: string;
  endTime: string;
  isActive: boolean;
};

export default function WorkingHours() {
  //   const [startTime, setStartTime] = useState("09:00");

  const [clinicWeek, setClinicWeek] = useState<DayHours[]>([
    { day: "Monday", startTime: "09:00", endTime: "17:00", isActive: true },
    { day: "Tuesday", startTime: "09:00", endTime: "17:00", isActive: true },
    { day: "Wednesday", startTime: "09:00", endTime: "17:00", isActive: true },
    { day: "Thursday", startTime: "09:00", endTime: "17:00", isActive: true },
    { day: "Friday", startTime: "09:00", endTime: "17:00", isActive: true },
    { day: "Saturday", startTime: "09:00", endTime: "13:00", isActive: false },
    { day: "Sunday", startTime: "09:00", endTime: "13:00", isActive: false },
  ]);

  const updateDay = (idx: number, changes: Partial<DayHours>) =>
    setClinicWeek((prev) =>
      prev.map((d, i) => (i === idx ? { ...d, ...changes } : d)),
    );

  const employees = [
    {
      role: "Clinic",
      name: "clinic sir lcasa",
      working: [
        { day: "Monday", startTime: "09:00", endTime: "17:00" },
        { day: "Tuesday", startTime: "09:00", endTime: "17:00" },
        { day: "Wednesday", startTime: "09:00", endTime: "17:00" },
        { day: "Thursday", startTime: "09:00", endTime: "17:00" },
        { day: "Friday", startTime: "09:00", endTime: "17:00" },
        { day: "Saturday", startTime: "09:00", endTime: "13:00" },
        { day: "Sunday", startTime: "09:00", endTime: "13:00" },
      ],
    },
    {
      role: "Reception",
      name: "nawal tangawiya",
      working: [
        { day: "Monday", startTime: "09:00", endTime: "17:00" },
        { day: "Tuesday", startTime: "09:00", endTime: "17:00" },
        { day: "Wednesday", startTime: "09:00", endTime: "17:00" },
        { day: "Thursday", startTime: "09:00", endTime: "17:00" },
        { day: "Friday", startTime: "09:00", endTime: "17:00" },
        { day: "Saturday", startTime: "09:00", endTime: "13:00" },
        // { day: "Sunday", startTime: "09:00", endTime: "13:00" },
      ],
    },
    {
      role: "Doctor",
      name: "Youssef Benali",
      working: [
        // { day: "Monday", startTime: "09:00", endTime: "17:00" },
        { day: "9", startTime: "09:00", endTime: "17:00" },
        { day: "Wednesday", startTime: "09:00", endTime: "17:00" },
        { day: "Thursday", startTime: "09:00", endTime: "17:00" },
        { day: "Friday", startTime: "09:00", endTime: "17:00" },
        { day: "Saturday", startTime: "09:00", endTime: "13:00" },
        { day: "Sunday", startTime: "09:00", endTime: "13:00" },
      ],
    },
  ];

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
          <div className="w-full overflow-x-auto rounded-xl">
            <table className="w-full">
              <thead>
                <tr className="border-y-2 border-slate-200">
                  <th className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wider text-slate-500">
                    EMPLOYEE
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wider text-slate-500">
                    MON
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wider text-slate-500">
                    TUE
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wider text-slate-500">
                    WED
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wider text-slate-500">
                    THU
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wider text-slate-500">
                    FRI
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wider text-slate-500">
                    SAT
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wider text-slate-500">
                    SUN
                  </th>
                </tr>
              </thead>
              <tbody>
                {employees.map((ele, idx) => {
                  return (
                    <>
                      <tr
                        key={idx}
                        className="border-b border-slate-100 transition-colors last:border-b-0 hover:bg-slate-50"
                      >
                        <td className="px-4 py-3 text-sm capitalize font-extrabold">
                          {ele.name}
                        </td>
                        <td className="px-4 py-3 text-sm capitalize text-slate-600">
                          {ele.working.find(
                            (ele) =>
                              ele.day.toUpperCase().startsWith("MON") == true,
                          ) !== undefined ? (
                            <div
                              className={`w-full ${ele.role === "Clinic" ? "bg-slate-400" : ele.role === "Doctor" ? "bg-blue-400" : "bg-green-400"} text-slate-900 font-bold text-center rounded-2xl px-4 py-1`}
                            >
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("MON") ==
                                    true,
                                )?.startTime
                              }
                              {"-"}
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("MON") ==
                                    true,
                                )?.startTime
                              }
                            </div>
                          ) : (
                            <div className="text-slate-800 font-bold text-center">
                              Day OFF
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm capitalize text-slate-600">
                          {ele.working.find(
                            (ele) =>
                              ele.day.toUpperCase().startsWith("MON") == true,
                          ) !== undefined ? (
                            <div
                              className={`w-full ${ele.role === "Clinic" ? "bg-slate-400" : ele.role === "Doctor" ? "bg-blue-400" : "bg-green-400"} text-slate-900 font-bold text-center rounded-2xl px-4 py-1`}
                            >
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("MON") ==
                                    true,
                                )?.startTime
                              }
                              {"-"}
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("MON") ==
                                    true,
                                )?.startTime
                              }
                            </div>
                          ) : (
                            <div className="text-slate-800 font-bold text-center">
                              Day OFF
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm capitalize text-slate-600">
                          {ele.working.find(
                            (ele) =>
                              ele.day.toUpperCase().startsWith("TUE") == true,
                          ) !== undefined ? (
                            <div
                              className={`w-full ${ele.role === "Clinic" ? "bg-slate-400" : ele.role === "Doctor" ? "bg-blue-400" : "bg-green-400"} text-slate-900 font-bold text-center rounded-2xl px-4 py-1`}
                            >
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("TUE") ==
                                    true,
                                )?.startTime
                              }
                              {"-"}
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("TUE") ==
                                    true,
                                )?.startTime
                              }
                            </div>
                          ) : (
                            <div className="text-slate-800 font-bold text-center">
                              Day OFF
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm capitalize text-slate-600">
                          {ele.working.find(
                            (ele) =>
                              ele.day.toUpperCase().startsWith("WED") == true,
                          ) !== undefined ? (
                            <div
                              className={`w-full ${ele.role === "Clinic" ? "bg-slate-400" : ele.role === "Doctor" ? "bg-blue-400" : "bg-green-400"} text-slate-900 font-bold text-center rounded-2xl px-4 py-1`}
                            >
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("WED") ==
                                    true,
                                )?.startTime
                              }
                              {"-"}
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("WED") ==
                                    true,
                                )?.startTime
                              }
                            </div>
                          ) : (
                            <div className="text-slate-800 font-bold text-center">
                              Day OFF
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm capitalize text-slate-600">
                          {ele.working.find(
                            (ele) =>
                              ele.day.toUpperCase().startsWith("THU") == true,
                          ) !== undefined ? (
                            <div
                              className={`w-full ${ele.role === "Clinic" ? "bg-slate-400" : ele.role === "Doctor" ? "bg-blue-400" : "bg-green-400"} text-slate-900 font-bold text-center rounded-2xl px-4 py-1`}
                            >
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("THU") ==
                                    true,
                                )?.startTime
                              }
                              {"-"}
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("THU") ==
                                    true,
                                )?.startTime
                              }
                            </div>
                          ) : (
                            <div className="text-slate-800 font-bold text-center">
                              Day OFF
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm capitalize text-slate-600">
                          {ele.working.find(
                            (ele) =>
                              ele.day.toUpperCase().startsWith("FRI") == true,
                          ) !== undefined ? (
                            <div
                              className={`w-full ${ele.role === "Clinic" ? "bg-slate-400" : ele.role === "Doctor" ? "bg-blue-400" : "bg-green-400"} text-slate-900 font-bold text-center rounded-2xl px-4 py-1`}
                            >
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("FRI") ==
                                    true,
                                )?.startTime
                              }
                              {"-"}
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("FRI") ==
                                    true,
                                )?.startTime
                              }
                            </div>
                          ) : (
                            <div className="text-slate-800 font-bold text-center">
                              Day OFF
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm capitalize text-slate-600">
                          {ele.working.find(
                            (ele) =>
                              ele.day.toUpperCase().startsWith("SAT") == true,
                          ) !== undefined ? (
                            <div
                              className={`w-full ${ele.role === "Clinic" ? "bg-slate-400" : ele.role === "Doctor" ? "bg-blue-400" : "bg-green-400"} text-slate-900 font-bold text-center rounded-2xl px-4 py-1`}
                            >
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("SAT") ==
                                    true,
                                )?.startTime
                              }
                              {"-"}
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("SAT") ==
                                    true,
                                )?.startTime
                              }
                            </div>
                          ) : (
                            <div className="text-slate-800 font-bold text-center">
                              Day OFF
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm capitalize text-slate-600">
                          {ele.working.find(
                            (ele) =>
                              ele.day.toUpperCase().startsWith("SUN") == true,
                          ) !== undefined ? (
                            <div
                              className={`w-full ${ele.role === "Clinic" ? "bg-slate-400" : ele.role === "Doctor" ? "bg-blue-400" : "bg-green-400"} text-slate-900 font-bold text-center rounded-2xl px-4 py-1`}
                            >
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("SUN") ==
                                    true,
                                )?.startTime
                              }
                              {"-"}
                              {
                                ele.working.find(
                                  (ele) =>
                                    ele.day.toUpperCase().startsWith("SUN") ==
                                    true,
                                )?.startTime
                              }
                            </div>
                          ) : (
                            <div className="text-slate-800 font-bold text-center">
                              Day OFF
                            </div>
                          )}
                        </td>
                      </tr>
                    </>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="w-full border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
              Week <span className="text-[#1a6cff]">at a glance</span>
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Who works when. Amber cells fall outside the clinic's opening
              hours.
            </p>
          </div>
          <div className="flex w-full flex-col items-stretch justify-start gap-3">
            {clinicWeek.map((ele, idx) => {
              return (
                <div
                  key={ele.day}
                  className={`flex w-full flex-nowrap items-center justify-start gap-3 rounded-xl border px-4 py-3 transition-colors sm:gap-5 ${ele.isActive ? "border-slate-200 bg-white" : "border-slate-100 bg-slate-50"}`}
                >
                  <Toggle
                    value={ele.isActive}
                    setValue={(val: boolean) =>
                      updateDay(idx, { isActive: val })
                    }
                  />
                  <p className="w-24 shrink-0 text-sm font-semibold text-slate-900">
                    {ele.day}
                  </p>
                  {ele.isActive ? (
                    <div className="flex flex-1 flex-nowrap items-center justify-start gap-3 sm:gap-5">
                      <TimeInput
                        id={`start-time-${ele.day}`}
                        label=""
                        value={ele.startTime}
                        setValue={(val: string) =>
                          updateDay(idx, { startTime: val })
                        }
                        required
                      />
                      <p className="text-sm text-slate-500">to</p>
                      <TimeInput
                        id={`end-time-${ele.day}`}
                        label=""
                        value={ele.endTime}
                        setValue={(val: string) =>
                          updateDay(idx, { endTime: val })
                        }
                        required
                      />
                    </div>
                  ) : (
                    <p className="text-sm font-bold text-slate-400">Closed</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
