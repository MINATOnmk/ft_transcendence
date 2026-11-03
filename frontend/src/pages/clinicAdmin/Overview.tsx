import type { IconType } from "react-icons";
import { LuBookUser, LuConciergeBell, LuUsers } from "react-icons/lu";

type CardList = {
  title: string;
  subtitle: string;
  number: number;
  Icon: IconType;
  primary: boolean;
};

type CardPropes = {
  title: string;
  subtitle: string;
  number: number;
  Icon: IconType;
  primary: boolean;
  idx: number;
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
      className={`w-full py-5 px-3 rounded-2xl shadow-sm ${primary ? "bg-[#1a6cfe] text-white" : "bg-white text-slate-600"} flex-col items-start justify-between gap-5`}
    >
      <div className={`flex items-start justify-between gap-5`}>
        <p className="font-bold text-lg">{title}</p>
        <div className="bg-blue-100 text-[#1a6cfe] p-2 rounded-2xl">
          {<Icon />}
        </div>
      </div>
      <h2 className="font-extrabold text-4xl">{number}</h2>
      <p className="text-sm">{subtitle}</p>
    </div>
  );
};

export default function OverviewClinicAdmin() {
  const Staffoverview: CardList[] = [
    {
      title: "Appointments today",
      subtitle: "14 seen, 40 stell to come.",
      number: 54,
      Icon: LuBookUser,
      primary: true,
    },
    {
      title: "Stuff on duty",
      subtitle: "2 Doctor, 3 Reception",
      number: 4,
      Icon: LuUsers,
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

  return (
    <>
      <div className="p-3 sm:p-5 flex flex-col justify-between items-center gap-10">
        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:flex-row lg:items-center">
          <div className="flex min-w-0 flex-col items-start justify-start gap-1.5 sm:gap-2">
            <h1 className="text-3xl font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Clinic <span className="text-[#1a6cfe]">Overview</span>
            </h1>
            <p className="w-full text-sm text-slate-500 sm:text-base">
              Set when the clinic is open and when each employee works. Patients
              can only book inside these hours.
            </p>
          </div>
        </div>

        <div className="w-full flex flex-col md:flex-row items-start justify-between gap-5">
          {Staffoverview.map((ele, key) => {
            return (
              <Card
                key={key}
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



      </div>
    </>
  );
}
