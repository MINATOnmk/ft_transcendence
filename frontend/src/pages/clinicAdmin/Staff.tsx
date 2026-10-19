import {
  LuBanknote,
  LuConciergeBell,
  //   LuDelete,
  LuDownload,
  LuInfo,
  LuSave,
  LuSquarePen,
  LuTrash,
  LuUserPlus,
} from "react-icons/lu";
import { ButtonBlue, ButtonWhite } from "../../components/UI/Button";
import type { IconType } from "react-icons";
import { useState } from "react";
// import { Textarea } from "../../components/UI/Textarea";
import { Input } from "../../components/UI/Inputs";
import { RadioInput } from "../../components/UI/RadioInput";

type CardPropes = {
  title: string;
  subtitle: string;
  number: number;
  Icon: IconType;
  primary: boolean;
  idx: number;
};

type CardList = {
  title: string;
  subtitle: string;
  number: number;
  Icon: IconType;
  primary: boolean;
};

type EmplyeesList = {
  name: string;
  email: string;
  role: "Doctor" | "Reception";
  status: "Acitve" | "On leave";
};

const Card = ({
  title,
  subtitle,
  number,
  Icon,
  primary = false,
  idx,
}: CardPropes) => {
  return (
    <div
      key={idx}
      className={`w-full py-5 px-3 rounded-2xl shadow-sm ${primary ? "bg-[#1a6cff] text-white" : "bg-white text-slate-600"} flex-col items-start justify-between gap-5`}
    >
      <div className={`flex items-start justify-between gap-5`}>
        <p className="font-bold text-lg">{title}</p>
        <div className="bg-blue-100 text-[#1a6cff] p-2 rounded-2xl">
          {<Icon />}
        </div>
      </div>
      <h2 className="font-extrabold text-4xl">{number}</h2>
      <p className="text-sm">{subtitle}</p>
    </div>
  );
};
export default function StaffPage() {
  const [name, setName] = useState("");
  const [filterBy, setFilterBy] = useState("all");
  const [searchbyname, setSearchbyname] = useState("");
  const [employeeType, setEmployeeType] = useState("");

  const employeeTypes = [
    { label: "reception employee", value: "Reception" },
    { label: "doctor employee", value: "Doctor" },
  ];

  const Staffoverview: CardList[] = [
    {
      title: "Total staff",
      subtitle: "4 active right now",
      number: 10,
      Icon: LuUserPlus,
      primary: true,
    },
    {
      title: "Doctors",
      subtitle: "Each doctor has a room and a private account",
      number: 4,
      Icon: LuBanknote,
      primary: false,
    },
    {
      title: "Reception",
      subtitle: "Front desk and billing",
      number: 1,
      Icon: LuConciergeBell,
      primary: false,
    },
  ];

  const bodyTable: EmplyeesList[] = [
    {
      name: "Youssef Benali",
      email: "y.benali@alamal-clinic.ma",
      role: "Doctor",
      status: "Acitve",
    },
    {
      name: "Reda Fassi",
      email: "r.fassi@alamal-clinic.ma",
      role: "Doctor",
      status: "On leave",
    },
    {
      name: "Nadia Tazi",
      email: "n.Nadia@alamal-clinic.ma",
      role: "Doctor",
      status: "Acitve",
    },
    {
      name: "Hajar Amrani",
      email: "h.Amrani@alamal-clinic.ma",
      role: "Reception",
      status: "Acitve",
    },
    {
      name: "nawal tanjawiya",
      email: "n.tanjawiya@alamal-clinic.ma",
      role: "Reception",
      status: "Acitve",
    },
    {
      name: "Youssef Benali",
      email: "y.benali@alamal-clinic.ma",
      role: "Doctor",
      status: "On leave",
    },
  ];
  return (
    <>
      <div className="p-3 sm:p-5 flex flex-col justify-between items-center gap-10">
        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:flex-row lg:items-center">
          <div className="flex w-full flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex min-w-0 items-center gap-4 sm:items-start sm:gap-5">
              <div className="flex min-w-0 flex-col items-start justify-start gap-1.5 sm:gap-2">
                <h1 className="text-3xl font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-4xl">
                  Clinic <span className="text-[#1a6cff]">staff</span>
                </h1>
                <p className="max-w-md text-sm text-slate-500 sm:text-base">
                  Register doctors and reception staff, and control who can sign
                  in.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-3 xl:justify-end">
              <ButtonWhite
                text={"preview public page"}
                action={() => {}}
                Icon={LuDownload}
                padding={"py-2.5 px-4 sm:px-6"}
              />
              <ButtonBlue
                text={"save changes"}
                action={() => {}}
                Icon={LuUserPlus}
                padding={"py-2.5 px-4 sm:px-6"}
              />
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col md:flex-row items-start justify-between gap-5">
          {Staffoverview.map((ele, key) => {
            return (
              <Card
                title={ele.title}
                subtitle={ele.subtitle}
                number={ele.number}
                Icon={ele.Icon}
                primary={ele.primary}
                idx={key}
              />
            );
          })}
        </div>

        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex w-full flex-col items-start justify-between gap-5">
            <div className="flex w-full flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-xl">
                  Team <span className="text-[#1a6cff]">members</span>
                </h2>
                {/* text-slate-400 text-xs -> text-slate-500 text-sm: better contrast, matches the other subtitles */}
                <p className="mt-1 text-sm text-slate-500">
                  Everyone who can sign in to Al Amal Clinic.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center xl:w-auto">
                <div className="flex w-full items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 sm:w-auto">
                  <span
                    className={`flex-1 cursor-pointer select-none rounded-lg px-3 py-1.5 text-center text-sm font-medium transition-colors sm:flex-none ${filterBy == "all" ? "bg-[#1a6cff] text-white shadow-sm" : "text-slate-600 hover:bg-white hover:text-slate-900"}`}
                    onClick={() => setFilterBy("all")}
                  >
                    All
                  </span>
                  <span
                    className={`flex-1 cursor-pointer select-none rounded-lg px-3 py-1.5 text-center text-sm font-medium transition-colors sm:flex-none ${filterBy == "Doctors" ? "bg-[#1a6cff] text-white shadow-sm" : "text-slate-600 hover:bg-white hover:text-slate-900"}`}
                    onClick={() => setFilterBy("Doctors")}
                  >
                    Doctors
                  </span>
                  <span
                    className={`flex-1 cursor-pointer select-none rounded-lg px-3 py-1.5 text-center text-sm font-medium transition-colors sm:flex-none ${filterBy == "Reception" ? "bg-[#1a6cff] text-white shadow-sm" : "text-slate-600 hover:bg-white hover:text-slate-900"}`}
                    onClick={() => setFilterBy("Reception")}
                  >
                    Reception
                  </span>
                </div>

                <div className="w-full sm:w-64">
                  <input
                    type={"search"}
                    placeholder={"search by name"}
                    value={searchbyname}
                    onChange={(e) => setSearchbyname(e.currentTarget.value)}
                    className="w-full rounded-xl border border-[#D5DFF0] bg-white px-4 py-2 text-base text-[#172554] outline-none transition-colors placeholder:text-gray-400 focus:border-[#1A6CFE] focus:ring-2 focus:ring-[#1A6CFE]/10"
                  />
                </div>
              </div>
            </div>

            <div className="w-full overflow-x-auto rounded-xl">
              <table className="w-full">
                <thead>
                  <tr className="border-y-2 border-slate-200">
                    <th className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wider text-slate-500">
                      EMPLOYEE
                    </th>
                    <th className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wider text-slate-500">
                      ROLE
                    </th>
                    <th className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wider text-slate-500">
                      STATUS
                    </th>
                    {/* text-end: the actions column is aligned to the right, same as its buttons */}
                    <th className="px-4 py-3 text-end text-xs font-bold uppercase tracking-wider text-slate-500">
                      actiens
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {bodyTable.map((ele, idx) => {
                    return (
                      // hover:bg-slate-50 highlights the row; last:border-b-0 removes the double line at the bottom
                      <tr
                        key={idx}
                        className="border-b border-slate-100 transition-colors last:border-b-0 hover:bg-slate-50"
                      >
                        <td className="px-4 py-3 text-sm font-medium capitalize text-slate-900 flex justify-baseline items-start gap-2">
                          <div className="w-10 h-10 bg-amber-200 rounded-2xl border border-amber-600 text-center p-2">
                            {ele.name.split(" ").map((ele, idx) => {
                              return (
                                <span key={idx} className="text-amber-700">
                                  {ele[0].toUpperCase()}
                                </span>
                              );
                            })}
                          </div>
                          <div className="flex flex-col justify-between items-start">
                            <p className="text-sm font-bold">
                              {ele.role === "Doctor" && "Dr."} {ele.name}
                            </p>
                            <p className="text-xs text-slate-600">
                              {ele.email}
                            </p>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm capitalize text-slate-600">
                          {ele.role}
                        </td>
                        <td className="px-4 py-3 text-sm capitalize text-slate-600">
                          {ele.status}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-end">
                          <button
                            type="button"
                            className="mr-1.5 cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
                          >
                            <LuInfo />
                          </button>
                          <button
                            type="button"
                            className="mr-1.5 cursor-pointer rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-[#1a6cff] transition-colors hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                          >
                            <LuSquarePen />
                          </button>
                          <button
                            type="button"
                            className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                          >
                            <LuTrash />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="w-full border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
              Register <span className="text-[#1a6cff]">employee</span>
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Create an account for emplyee.
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <div className="w-full sm:col-span-2">
              <Input
                id="name"
                label="full name"
                setValue={setName}
                value={name}
                placeholder="First and Last name"
              />
            </div>

            <div className="grid w-full grid-cols-1 gap-4 sm:col-span-2 sm:grid-cols-2 sm:gap-5">
              <Input
                id="Email"
                label="Email"
                setValue={setName}
                value={name}
                placeholder="ex: contact@alamal-clinic.ma"
              />
              <Input
                id="password"
                label="password"
                setValue={setName}
                type={"password"}
                value={name}
                placeholder="Enter your password"
              />
            </div>

            <div className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 sm:col-span-2">
              <RadioInput
                id="role"
                label="Employee role"
                value={employeeType}
                setValue={setEmployeeType}
                options={employeeTypes}
                direction="row"
              />
            </div>

            <div className="flex w-full flex-col border-t border-slate-100 pt-5 sm:col-span-2 sm:flex-row sm:justify-end [&>*]:w-full sm:[&>*]:w-auto">
              <ButtonBlue text="Save" action={() => {}} Icon={LuSave} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
