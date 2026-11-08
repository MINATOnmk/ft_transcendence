import {
  LuBanknote,
  LuConciergeBell,
  LuInfo,
  LuSave,
  LuSquarePen,
  LuTrash,
  LuUserPlus,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import { useEffect, useState } from "react";
import { Input } from "../../components/UI/Inputs";
import { RadioInput } from "../../components/UI/RadioInput";
import { ButtonBlue } from "@/components/UI/Buttons";
import {
  UserRole,
  type DoctorType,
  type ReceptionType,
} from "@/types/UsersTypes";
import api from "@/APIs/api";
import { toast } from "react-toastify";
import { useAuth } from "@/context/useAuth";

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

export default function StaffPage() {
  const { user, profile } = useAuth();
  const [filterBy, setFilterBy] = useState("All");
  const [searchbyname, setSearchbyname] = useState("");

  const [doctors, setDoctors] = useState<DoctorType[]>([]);
  const [receptions, setReceptions] = useState<ReceptionType[]>([]);

  const [fisrtName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<string>("");

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission

    console.log("Form submitted with values:", {
      fisrtName,
      lastName,
      email,
      password,
      role,
    });

    if (profile && profile.clinic && profile.clinic?.id === null) {
      toast.info("you don't have a clinic yet, please create one first");
      return;
    }

    if (!fisrtName || !lastName || !email || !password || !role) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const data = {
      first_name: fisrtName,
      last_name: lastName,
      clinic_id: profile?.clinic?.id,
      email: email,
      password: password,
    };

    try {
      const response =
        (role as "Doctor" | "Reception") === "Doctor"
          ? await api
              .post(`/doctor/register`, data)
              .then((res) => res.data)
              .catch((err) => {
                toast.error("Error registering doctor");
                console.error("Error registering doctor:", err);
                throw err;
              })
          : await api
              .post(`/reception/register`, data)
              .then((res) => res.data)
              .catch((err) => {
                toast.error("Error registering reception staff");
                console.error("Error registering reception staff:", err);
                throw err;
              });

      console.log("Response from API:", response.data);
      toast.success(`${role} registered successfully!`);

      setFirstName("");
      setLastName("");
      setEmail("");
      setPassword("");
      setRole("");
      if ((role as "Doctor" | "Reception") === "Doctor") {
        const newDoctor: DoctorType = response.data.doctor;
        newDoctor.user = response.data.user;
        setDoctors((prev) => [...prev, newDoctor]);
      } else {
        const newReception: ReceptionType = response.data.reception;
        newReception.user = response.data.user;
        setReceptions((prev) => [...prev, newReception]);
      }
    } catch (error) {
      console.error("Error submitting form:", error.response?.data || error);
      toast.error("An error occurred while submitting the form.");
    }
  };

  useEffect(() => {
    const getStaff = async () => {
      if (profile && profile.clinic && profile.clinic?.id === null) {
        toast.info("you don't have a clinic yet, please create one first");
        return;
      }

      try {
        const resDoctors = await api
          .get(`/doctor/clinic/${profile?.clinic?.id}`)
          .then((res) => res.data)
          .catch((err) => {
            toast.error("Error fetching doctors");
            console.error("Error fetching doctors:", err);
            throw err;
          });

        setDoctors(resDoctors.data);
        console.log("Doctors fetched:", resDoctors.data);

        const resReception = await api
          .get(`/reception/clinic/${profile?.clinic?.id}`)
          .then((res) => res.data)
          .catch((err) => {
            toast.error("Error fetching reception staff");
            console.error("Error fetching reception staff:", err);
            throw err;
          });

        setReceptions(resReception.data);
        console.log("Reception staff fetched:", resReception.data);
      } catch (error) {
        console.error("Error fetching staff:", error);
      }
    };

    getStaff();
  }, []);

  const Staffoverview: CardList[] = [
    {
      title: "Total staff",
      subtitle: "4 active right now",
      number: doctors.length + receptions.length,
      Icon: LuUserPlus,
      primary: true,
    },
    {
      title: "Doctors",
      subtitle: "Each doctor has a room and a private account",
      number: doctors.length,
      Icon: LuBanknote,
      primary: false,
    },
    {
      title: "Reception",
      subtitle: "Front desk and billing",
      number: receptions.length,
      Icon: LuConciergeBell,
      primary: false,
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
                  Clinic <span className="text-[#1a6cfe]">staff</span>
                </h1>
                <p className="max-w-md text-sm text-slate-500 sm:text-base">
                  Register doctors and reception staff, and control who can sign
                  in.
                </p>
              </div>
            </div>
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

        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex w-full flex-col items-start justify-between gap-5">
            <div className="flex w-full flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-xl">
                  Team <span className="text-[#1a6cfe]">members</span>
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Everyone who can sign in to Al Amal Clinic.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center xl:w-auto">
                <div className="flex w-full items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 sm:w-auto">
                  <span
                    className={`flex-1 cursor-pointer select-none rounded-lg px-3 py-1.5 text-center text-sm font-medium transition-colors sm:flex-none ${filterBy == "All" ? "bg-[#1a6cfe] text-white shadow-sm" : "text-slate-600 hover:bg-white hover:text-slate-900"}`}
                    onClick={() => setFilterBy("All")}
                  >
                    All
                  </span>
                  <span
                    className={`flex-1 cursor-pointer select-none rounded-lg px-3 py-1.5 text-center text-sm font-medium transition-colors sm:flex-none ${filterBy == "Doctors" ? "bg-[#1a6cfe] text-white shadow-sm" : "text-slate-600 hover:bg-white hover:text-slate-900"}`}
                    onClick={() => setFilterBy("Doctors")}
                  >
                    Doctors
                  </span>
                  <span
                    className={`flex-1 cursor-pointer select-none rounded-lg px-3 py-1.5 text-center text-sm font-medium transition-colors sm:flex-none ${filterBy == "Reception" ? "bg-[#1a6cfe] text-white shadow-sm" : "text-slate-600 hover:bg-white hover:text-slate-900"}`}
                    onClick={() => setFilterBy("Receptions")}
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
                  {doctors.length + receptions.length !== 0 ? (
                    <>
                      {(filterBy === 'All' || filterBy === 'Doctors') && doctors.map((ele, idx) => {
                        return (
                          <tr
                            key={idx}
                            className="border-b border-slate-100 transition-colors last:border-b-0 hover:bg-slate-50"
                          >
                            <td className="px-4 py-3 text-sm font-medium capitalize text-slate-900 flex justify-baseline items-start gap-2">
                              <div className="w-10 h-10 bg-amber-200 rounded-2xl border border-amber-600 text-center p-2">
                                {ele.photo_url ? (
                                  <img
                                    src={`http://localhost:3000${ele.photo_url}`}
                                    alt="profile"
                                    className="w-full h-full rounded-2xl object-cover"
                                  />
                                ) : (
                                  <span key={idx} className="text-amber-700">
                                    {ele?.first_name[0].toUpperCase()}
                                    {ele?.last_name[0].toUpperCase()}
                                  </span>
                                )}
                              </div>
                              <div className="flex flex-col justify-between items-start">
                                <p className="text-sm font-bold">
                                  {ele?.user?.role === UserRole.DOCTOR && "Dr."}{" "}
                                  {ele.last_name} {ele.first_name}
                                </p>
                                <p className="text-xs text-slate-600">
                                  {ele?.user?.email}
                                </p>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-sm capitalize text-slate-600">
                              {ele?.user?.role === UserRole.DOCTOR && "Doctor"}
                            </td>
                            <td className="px-4 py-3 text-sm capitalize text-slate-600">
                              {ele.is_active ? "Active" : "On leave"}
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
                                className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                              >
                                <LuTrash />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                      {(filterBy === 'All' || filterBy === 'Receptions') && receptions.map((ele, idx) => {
                        return (
                          <tr
                            key={idx}
                            className="border-b border-slate-100 transition-colors last:border-b-0 hover:bg-slate-50"
                          >
                            <td className="px-4 py-3 text-sm font-medium capitalize text-slate-900 flex justify-baseline items-start gap-2">
                              <div className="w-10 h-10 bg-amber-200 rounded-2xl border border-amber-600 text-center p-2">
                                <span key={idx} className="text-amber-700">
                                  {ele?.first_name[0].toUpperCase()}
                                  {ele?.last_name[0].toUpperCase()}
                                </span>
                              </div>
                              <div className="flex flex-col justify-between items-start">
                                <p className="text-sm font-bold">
                                  {ele?.user?.role === UserRole.DOCTOR && "Dr."}{" "}
                                  {ele.last_name} {ele.first_name}
                                </p>
                                <p className="text-xs text-slate-600">
                                  {ele?.user?.email}
                                </p>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-sm capitalize text-slate-600">
                              {ele?.user?.role === UserRole.RECEPTION_EMPLOYEE && "Reception"}
                            </td>
                            <td className="px-4 py-3 text-sm capitalize text-slate-600">
                              {ele.is_active ? "Active" : "On leave"}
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
                                className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                              >
                                <LuTrash />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </>
                  ) : (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-4 py-3 text-center text-sm text-slate-500"
                      >
                        No employees found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="w-full border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
              Register <span className="text-[#1a6cfe]">employee</span>
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Create an account for emplyee.
            </p>
          </div>

          <div className="w-full">
            <form
              onSubmit={(e) => handleSubmit(e)}
              className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5"
            >
              <div className="grid w-full grid-cols-1 gap-4 sm:col-span-2 sm:grid-cols-2 sm:gap-5">
                <Input
                  id="name"
                  label="First Name"
                  setValue={setFirstName}
                  value={fisrtName}
                  placeholder="First and Last name"
                />
                <Input
                  id="name"
                  label="Last Name"
                  setValue={setLastName}
                  value={lastName}
                  placeholder="First and Last name"
                />
              </div>

              <div className="grid w-full grid-cols-1 gap-4 sm:col-span-2 sm:grid-cols-2 sm:gap-5">
                <Input
                  id="Email"
                  label="Email"
                  setValue={setEmail}
                  value={email}
                  placeholder="ex: contact@alamal-clinic.ma"
                />
                <Input
                  id="password"
                  label="Password"
                  setValue={setPassword}
                  type={"password"}
                  value={password}
                  placeholder="Enter your password"
                />
              </div>

              <div className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 sm:col-span-2">
                <RadioInput
                  id="role"
                  label="Employee Role"
                  value={role}
                  setValue={setRole}
                  options={[
                    { label: "reception employee", value: "Reception" },
                    { label: "doctor employee", value: "Doctor" },
                  ]}
                  direction="row"
                />
              </div>

              <div className="flex w-full flex-col border-t border-slate-100 pt-5 sm:col-span-2 sm:flex-row sm:justify-end">
                <ButtonBlue
                  text="Save"
                  action={() => {}}
                  Icon={LuSave}
                  type="submit"
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
