import {
  LuBuilding,
  LuFileText,
  LuGlobe,
  LuHospital,
  LuLocate,
  LuLocateFixed,
  LuNetwork,
  LuPhone,
  LuX,
  //   LuFileEdit,
} from "react-icons/lu";
import { useEffect, useState } from "react";
import { Input } from "../../components/UI/Inputs";
import { Textarea } from "../../components/UI/Textarea";
import { FileUpload } from "../../components/UI/FileUpload";
import type { ClinicType, SpecialtiesType } from "@/types/UsersTypes";
import api from "@/APIs/api";
import { toast } from "react-toastify";
import { LucideEdit } from "lucide-react";
import type { IconType } from "react-icons";
import { useAuth } from "@/context/useAuth";

// interface  {
//     id: number;
//     name: string;
// };

interface clinicpreview {
  icon: IconType;
  label: string;
  name: string;
}

const handleSubmit = () => {};

export default function ClinicPage() {
  const [name, setName] = useState("");
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [picture, setPicture] = useState<File | null>(null);

  const { user, profile } = useAuth();
  const [clinicData, setClinicData] = useState<ClinicType | null>(null);
  const [specialtiesData, setSpecialtiesData] = useState<SpecialtiesType[]>([]);
  const [editingClinic, setEditingClinic] = useState<boolean>(false);

  const handleStartEdit = () => {
    setEditingClinic(true);
  };

  useEffect(() => {
    const getSpecialties = async () => {
      try {
        const resSpecialties = await api
          .get("/specialties")
          .then((res) => res.data)
          .catch((err) => {
            console.log(err.response?.data.statusCode);
            throw err;
          });
        setSpecialtiesData(resSpecialties.data);

        const resClinic = await api
          .get(`/clinic/byAdmin/${profile?.id}`)
          .then((res) => res.data)
          .catch((err) => {
            const statusCode = err.response?.data.statusCode || 400;
            console.log(err.response?.data.statusCode);
            console.log(err);
            if (statusCode === 404) {
              toast.info("You don't have a clinic yet, please create one.");
            } else {
              throw err;
            }
          });

        setClinicData(resClinic.data);

        if (!clinicData) {
          setEditingClinic(true);
        }
      } catch (error) {
        console.error("Error fetching data. Please try again later.", error);
        // toast.error("Error fetching data. Please try again later.");
      }
    };

    getSpecialties();
  }, [clinicData]);

  const isIn = (target: string) => {
    return specialties.find((ele) => ele === target);
  };
  const handleSpecialties = (target: string) => {
    if (isIn(target)) {
      setSpecialties(specialties.filter((ele) => ele !== target));
    } else {
      setSpecialties((prev) => [...prev, target]);
    }
  };

  const clinic: ClinicType = {
    id: "1",
    clinic_Admin_id: "1",
    name: "clinic sir lcasa",
    description: "sir lcasa a wldi",
    logo_url: "https://picsum.photos/seed/iPICw/2165/3645",
    phone: "+212 5 00 00 00 00",
    city_id: "1",
    city: {
      id: "",
      name: "khouribga",
      region: "",
    },
    address: "firdaws bd.142",
    latitude: 9,
    longitude: 9,
    website: "https://google.com",
    specialties: [
      {
        id: "868ed6df-f943-41d7-a6f9-bf13286eeac5",
        name: "Palliative Care",
      },
      {
        id: "1d8ffeb7-676b-4a12-97ec-671d1a39b77e",
        name: "Cardiothoracic Surgery",
      },
      {
        id: "d2d5cb8e-2db8-438b-a2aa-8c3f675fdf25",
        name: "Infectious Disease",
      },
      {
        id: "16f711ca-bca4-4c19-a46d-299b488cfbac",
        name: "Occupational Medicine",
      },
    ],
  };

  const steelMissing = ["ICE number", "Description"];
  return (
    <>
      <div className="p-3 sm:p-5 flex flex-col justify-between items-center gap-10">
        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:flex-row lg:items-center">
          <div className="flex w-full flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex min-w-0 items-center gap-4 sm:items-start sm:gap-5">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#1a6cfe] to-blue-500 text-white shadow-lg shadow-blue-500/30 ring-4 ring-blue-100 sm:size-20">
                <LuHospital size={36} />
              </div>
              <div className="flex min-w-0 flex-col items-start justify-start gap-1.5 sm:gap-2">
                <h1 className="text-3xl font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-4xl">
                  Clinic <span className="text-[#1a6cfe]">profile</span>
                </h1>
                <p className="max-w-md text-sm text-slate-500 sm:text-base">
                  What patients see when they find and book your clinic online.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="flex w-full flex-col items-start justify-between gap-5 lg:flex-row lg:items-start">
          <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
              How patients see it
            </h2>

            <div className="flex w-full flex-col items-start justify-between gap-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 sm:p-6 lg:max-w-xl">
              <div className="flex min-w-0 items-center justify-between gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#1a6cfe] to-blue-500 text-white shadow-lg shadow-blue-500/30 ring-4 ring-blue-100 sm:size-16">
                  <LuHospital size={30} />
                </div>
                <div className="flex min-w-0 flex-col items-start justify-between gap-1">
                  <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                    {clinic.name}
                  </h2>
                  <p className="text-sm text-slate-500">
                    {clinic.city} . {clinic.address}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-start justify-between gap-2">
                {clinic.branch.map((ele, key) => {
                  return (
                    <p
                      key={key}
                      className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-100"
                    >
                      {ele}
                    </p>
                  );
                })}
              </div>

              <div className="w-full border-t border-slate-200 pt-5 sm:w-auto sm:border-t-0 sm:pt-0">
                <ButtonBlue
                  text="Book an appointment"
                  action={() => {}}
                  Icon={LuNotepadText}
                />
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex size-18 shrink-0 items-center justify-center rounded-full border-4 border-[#1a6cfe] bg-blue-50 text-lg font-bold text-[#1a6cfe] shadow-md shadow-blue-500/20 sm:size-20 sm:text-xl">
                100%
              </div>
              <div className="flex flex-col items-start justify-between gap-1">
                <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                  Profile completeness
                </h2>
                <p className="text-sm text-slate-500">
                  Complete profiles get more online bookings.
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col items-start justify-between gap-2.5 lg:w-auto lg:border-l lg:border-slate-200 lg:pl-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                STILL MISSING
              </p>
              <div className="flex w-full flex-col items-start justify-between">
                {steelMissing.map((ele, key) => {
                  return (
                    <p
                      key={key}
                      className="flex items-center justify-between gap-2 text-sm font-medium capitalize"
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400" />
                      {ele}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>
        </div> */}

        <div className="flex w-full flex-col sm:flex-row items-start justify-start gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex size-18 shrink-0 items-center justify-center rounded-full border-4 border-[#1a6cfe] bg-blue-50 text-lg font-bold text-[#1a6cfe] shadow-md shadow-blue-500/20 sm:size-20 sm:text-xl">
              100%
            </div>
            <div className="flex flex-col items-start justify-between gap-1">
              <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                Profile completeness
              </h2>
              <p className="text-sm text-slate-500">
                Complete profiles get more online bookings.
              </p>
            </div>
          </div>

          <div className="flex w-full flex-col items-start justify-between gap-2.5 lg:w-auto lg:border-l lg:border-slate-200 lg:pl-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              STILL MISSING
            </p>
            <div className="flex w-full flex-col items-start justify-between">
              {steelMissing.map((ele, key) => {
                return (
                  <p
                    key={key}
                    className="flex items-center justify-between gap-2 text-sm font-medium capitalize"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400" />
                    {ele}
                  </p>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="w-full flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                My <span className="text-[#1a6cfe]">Clinic</span>
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                How patients reach and find you.
              </p>
            </div>
            {!editingClinic && (
              <button
                type="button"
                onClick={handleStartEdit}
                disabled={!clinicData}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 p-1.5 text-xs font-medium text-[#1a6cfe] transition-colors hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <LucideEdit /> Edit
              </button>
            )}
          </div>
          {!editingClinic ? (
            <form onSubmit={handleSubmit} className="w-full space-y-5">
              <div className="flex w-full flex-col items-start justify-between gap-5">
                <div>
                  <h4 className="text-base font-semibold text-slate-900">
                    General <span className="text-[#1a6cfe]">information</span>
                  </h4>
                </div>
                <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                  <div className="w-full sm:col-span-2 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                    <Input
                      id="Clinic-name"
                      label="Clinic name"
                      setValue={setName}
                      value={name}
                      placeholder="Enter your name"
                    />
                    <FileUpload
                      id="logo"
                      label="Logo"
                      accept="image/*"
                      value={picture}
                      setValue={setPicture}
                    />
                  </div>
                  <div className="w-full sm:col-span-2">
                    <Textarea
                      id="description"
                      label="About the clinic"
                      setValue={setName}
                      value={name}
                      placeholder="Two or three sentences patients read on your public page."
                    />
                  </div>
                  <div className="w-full sm:col-span-2">
                    <div className="flex flex-col items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-[#34446A]">
                        Specialities offered
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        {specialtiesData &&
                          specialtiesData.map((ele, key) => {
                            return (
                              <div
                                key={key}
                                className={`flex cursor-pointer select-none items-center justify-between gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition duration-200 active:scale-95 ${isIn(ele.name) ? "border-blue-400 bg-blue-100 text-blue-700 hover:bg-blue-200" : "border-slate-300 bg-slate-50 text-slate-600 hover:bg-slate-100"}`}
                                onClick={() => handleSpecialties(ele.name)}
                              >
                                <p>{ele.name}</p>
                                <div
                                  className={`${isIn(ele.name) ? "visible" : "invisible"} transition duration-300`}
                                >
                                  <LuX />
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex w-full flex-col items-start justify-between gap-5">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                    Contact <span className="text-[#1a6cfe]">location</span>
                  </h2>
                </div>
                <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                  <div className="grid w-full grid-cols-1 gap-4 sm:col-span-2 sm:grid-cols-2 sm:gap-5">
                    <Input
                      id="Phoner"
                      label="Phone number"
                      setValue={setName}
                      value={name}
                      placeholder="Enter your Phone number"
                    />
                    <Input
                      id="Email"
                      label="Email"
                      setValue={setName}
                      value={name}
                      placeholder="ex: contact@alamal-clinic.ma"
                    />
                  </div>
                  <div className="w-full sm:col-span-2">
                    <Input
                      id="Website"
                      label="Website (optional)"
                      setValue={setName}
                      value={name}
                      placeholder="www."
                    />
                  </div>
                  <div className="grid w-full grid-cols-1 gap-4 sm:col-span-2 sm:grid-cols-2 sm:gap-5">
                    <Input
                      id="city"
                      label="City:"
                      setValue={setName}
                      value={name}
                      placeholder="city"
                    />
                    <Input
                      id="address"
                      label="Street address:"
                      setValue={setName}
                      value={name}
                      placeholder="ex: 12 Rue Ibn Sina, Maarif"
                    />
                  </div>
                  <div className="w-full sm:col-span-2">
                    <iframe
                      className="h-64 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm sm:h-80 lg:h-96"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1662.4267417707533!2d-7.556201676399537!3d33.557182899031744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda633302fdaaaab%3A0x5c416efa72c15d10!2z2K3Yr9mK2YLYqSDYrdmKINmE2KfZhNipINmF2LHZitmF!5e0!3m2!1sen!2sma!4v1792428684296!5m2!1sen!2sma"
                      width="600"
                      height="450"
                      style={{
                        border: 0,
                        //   allowfullscreen: "",
                        //   loading: "lazy",
                        //   referrerpolicy: "strict-origin-when-cross-origin",
                      }}
                    ></iframe>
                  </div>
                </div>
              </div>
            </form>
          ) : (
            <div className="grid w-full grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              <div className="flex w-full justify-start items-center gap-8 col-span-2">
                <div>
                  <img
                    className="size-36 sm:size-44 rounded-xl"
                    src={clinic.logo_url}
                    alt="clinic logo"
                  />
                </div>
                <div className="flex flex-col items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="capitalize text-xl font-bold text-slate-900">
                      {clinic.name || "—"}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase text-slate-500">
                      clinic description:
                    </p>
                    <p className="capitalize text-base font-bold text-slate-900">
                      {clinic.description || "—"}
                    </p>
                  </div>
                  <div className="min-w-0 flex items-center justify-evenly gap-10">
                    <p className="capitalize text-base font-bold text-slate-900 flex items-center gap-2">
                      <LuLocateFixed /> {clinic.city?.name || "—"}
                    </p>
                    <p className="capitalize text-base font-bold text-slate-900 flex items-center gap-2">
                      <LuBuilding /> {clinic.address || "—"}
                    </p>
                  </div>
                  <div className="min-w-0 flex items-center justify-evenly gap-10">
                    <p className="capitalize text-base font-bold text-slate-900 flex items-center gap-2">
                      <LuPhone /> {clinic.phone || "—"}
                    </p>
                    <p className="capitalize text-base font-bold text-slate-900 flex items-center gap-2">
                      <LuGlobe /> {clinic.website || "—"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="capitalize text-base font-bold text-slate-900">
                    Specialties:
                  </p>
                  <div className="flex flex-wrap items-start justify-start gap-2">
                    {clinic.specialties &&
                      clinic.specialties.map((ele, key) => {
                        return (
                          <p
                            key={key}
                            className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-100"
                          >
                            {ele.name}
                          </p>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
