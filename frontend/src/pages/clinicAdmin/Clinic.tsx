import {
  LuBuilding,
  LuFileText,
  LuGlobe,
  LuHospital,
  LuLocateFixed,
  LuPhone,
  LuX,
} from "react-icons/lu";
import { useEffect, useState } from "react";
import { Input } from "../../components/UI/Inputs";
import { Textarea } from "../../components/UI/Textarea";
import { FileUpload } from "../../components/UI/FileUpload";
import type {
  CitiesTypes,
  ClinicType,
  SpecialtiesType,
} from "@/types/UsersTypes";
import api from "@/APIs/api";
import { toast } from "react-toastify";
import { LucideEdit } from "lucide-react";
import { useAuth } from "@/context/useAuth";
import { ButtonBlue, ButtonWhite } from "@/components/UI/Buttons";

export default function ClinicPage() {
  const { profile } = useAuth();
  const [clinicData, setClinicData] = useState<ClinicType | null>(null);
  const [specialtiesData, setSpecialtiesData] = useState<SpecialtiesType[]>([]);
  const [citiesData, setCitiesData] = useState<CitiesTypes[]>([]);
  const [editingClinic, setEditingClinic] = useState<boolean>(false);

  const [clinicname, setClinicName] = useState<string>("");
  const [clinicdescription, setClinicDescription] = useState<string>("");
  const [clinicphone, setClinicPhone] = useState<string>("");
  const [cliniccity, setClinicCity] = useState<string>("");
  const [clinicaddress, setClinicAddress] = useState<string>("");
  const [clinicspecialties, setClinicSpecialties] = useState<SpecialtiesType[]>(
    [],
  );
  const [clinicwebsite, setClinicWebsite] = useState<string>("");
  const [clinicLogo, setClinicLogo] = useState<File | null>(null);
  const [profileCompleteness, setProfileCompleteness] = useState<number>(0);
  const [steelMissing, setSteelMissing] = useState<string[]>([]);
  
  const handleStartEdit = () => {
    setEditingClinic(true);

    if (clinicData) {
      setClinicName(clinicData.name);
      setClinicDescription(clinicData.description);
      setClinicPhone(clinicData.phone);
      setClinicCity(clinicData.city_id);
      setClinicAddress(clinicData.address);
      setClinicSpecialties(clinicData?.specialties || []);
      setClinicWebsite(clinicData.website);
      setClinicLogo(null);
    }
  };

  const unfilledFields = (clinicData: ClinicType | null) => {
    if (clinicData?.name === null || clinicData?.name === "") setSteelMissing((prev) => [...prev, "Name"]);
    if (clinicData?.description === null || clinicData?.description === "") setSteelMissing((prev) => [...prev, "Description"]);
    if (clinicData?.phone === null || clinicData?.phone === "") setSteelMissing((prev) => [...prev, "Phone"]);
    if (clinicData?.city_id === null || clinicData?.city_id === "") setSteelMissing((prev) => [...prev, "City"]);
    if (clinicData?.address === null || clinicData?.address === "") setSteelMissing((prev) => [...prev, "Address"]);
    if (clinicData?.specialties === null || clinicData?.specialties?.length === 0)
      setSteelMissing((prev) => [...prev, "Specialties"]);
    if (clinicData?.website === null || clinicData?.website === "") setSteelMissing((prev) => [...prev, "Website"]);
  };

  const calculateProfileCompleteness = (clinicData: ClinicType | null) => {
    const totalFields = 7;
    let filledFields = 0;

    if (clinicData === null) {
        setProfileCompleteness(0);
        return;
    };

    if (clinicData?.name !== null && clinicData?.name !== "") filledFields++;
    if (clinicData?.description !== null && clinicData?.description !== "") filledFields++;
    if (clinicData?.phone !== null && clinicData?.phone !== "") filledFields++;
    if (clinicData?.city_id !== null && clinicData?.city_id !== "") filledFields++;
    if (clinicData?.address !== null && clinicData?.address !== "") filledFields++;
    if (clinicData?.specialties !== null && clinicData?.specialties?.length > 0)
      filledFields++;
    if (clinicData?.website !== null && clinicData?.website !== "") filledFields++;
    if (clinicData?.logo_url !== null && clinicData?.logo_url !== "") filledFields++;

    setProfileCompleteness(Math.round((filledFields / totalFields) * 100));
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("clinic_Admin_id", profile?.id || "");
    formData.append("name", clinicname);
    formData.append("description", clinicdescription);
    formData.append("phone", clinicphone);
    formData.append("city_id", cliniccity);
    formData.append("address", clinicaddress);
    formData.append("website", clinicwebsite);
    formData.append("status", "active");
    // formData.append("logo_url", clinicLogo?.name || "");

    if (clinicLogo !== null) {
      formData.append("logo", clinicLogo);
    }

    clinicspecialties.forEach((s) => formData.append("specialtyIds", s.id));

    try {
      const res = clinicData
        ? await api
            .patch(`/clinic/${clinicData.id}`, formData)
            .then((res) => res.data)
            .catch((err) => {
              console.log(err.response);
              throw err;
            })
        : await api
            .post("/clinic", formData)
            .then((res) => res.data)
            .catch((err) => {
              console.log(err.response);
              throw err;
            });

      setClinicData(res.data || null);
      setEditingClinic(false);
      toast.success(clinicData ? "Clinic updated." : "Clinic created.");
    } catch (error) {
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
        // toast.error("An error occurred. Please try again later.");
      } else {
        toast.error("An error occurred. Please try again later.");
      }
      console.error(error);
    }
  };

  useEffect(() => {
    const getData = async () => {
      try {
        const resSpecialties = await api
          .get("/specialties")
          .then((res) => res.data)
          .catch((err) => {
            console.log(err.response);
            throw err;
          });
        setSpecialtiesData(resSpecialties.data);
      } catch (error) {
        console.log("Error fetching specialties. Please try again later.");
        console.error(error);
      }

      try {
        const resCities = await api
          .get("/cities")
          .then((res) => res.data)
          .catch((err) => {
            console.log(err.response);
            throw err;
          });
        setCitiesData(resCities.data);
        calculateProfileCompleteness(resCities.data);
        unfilledFields(resCities.data);
      } catch (error) {
        console.log("Error fetching cities. Please try again later.");
        console.error(error);
      }

      try {
        const resClinic = await api
          .get(`/clinic/byAdmin/${profile?.id}`)
          .then((res) => res.data)
          .catch((err) => {
            const statusCode = err.response?.data.statusCode || 400;
            if (statusCode === 404) {
              toast.info("You don't have a clinic yet, please create one.");
              setClinicData(null);
              return;
            } else {
              throw err;
            }
          });

        setClinicData(resClinic?.data || null);

        if (!resClinic || !resClinic.data) {
          setEditingClinic(true);
        }

      } catch (error) {
        console.log("Error fetching clinic data. Please try again later.");
        console.error(error);
      }
    };

    getData();
  }, [profile?.id]);

  const isIn = (target: string) => {
    return clinicspecialties.find((ele) => ele.name === target);
  };
  const handleSpecialties = (target: SpecialtiesType) => {
    if (isIn(target.name)) {
      setClinicSpecialties(
        clinicspecialties.filter((ele) => ele.name !== target.name),
      );
    } else {
      setClinicSpecialties((prev) => [...prev, target]);
    }
  };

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

        <div className="flex w-full flex-col sm:flex-row items-center justify-start gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">

          <div className="flex items-center justify-between gap-4">
            <div className="flex size-18 shrink-0 items-center justify-center rounded-full border-4 border-[#1a6cfe] bg-blue-50 text-lg font-bold text-[#1a6cfe] shadow-md shadow-blue-500/20 sm:size-20 sm:text-xl">
              {profileCompleteness}%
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
            <div className="grid w-full grid-cols-1 gap-x-10 sm:grid-cols-2 md:grid-cols-3">
                {steelMissing.map((ele, key) => {
                    return (
                    <p
                        key={key}
                        className="flex items-center justify-start gap-2 text-sm font-medium capitalize"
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
                // disabled={!clinicData}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 p-1.5 text-xs font-medium text-[#1a6cfe] transition-colors hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <LucideEdit /> Edit
              </button>
            )}
          </div>

          {editingClinic ? (
            <form
              onSubmit={(e) => handleSubmit(e)}
              className="w-full space-y-5"
            >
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
                      setValue={setClinicName}
                      value={clinicname}
                      placeholder="Enter your name"
                    />
                    <FileUpload
                      id="logo"
                      label="Logo"
                      accept="image/*"
                      value={clinicLogo}
                      setValue={setClinicLogo}
                    />
                  </div>
                  <div className="w-full sm:col-span-2">
                    <Textarea
                      id="description"
                      label="About the clinic"
                      placeholder="Two or three sentences patients read on your public page."
                      value={clinicdescription}
                      setValue={setClinicDescription}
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
                                onClick={() => handleSpecialties(ele)}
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
                      setValue={setClinicPhone}
                      value={clinicphone}
                      placeholder="Enter your Phone number"
                    />
                    <Input
                      id="Website"
                      label="Website (optional)"
                      setValue={setClinicWebsite}
                      value={clinicwebsite}
                      placeholder="ex: https://www.clinic.ma"
                    />
                  </div>
                  <div className="grid w-full grid-cols-1 gap-4 sm:col-span-2 sm:grid-cols-2 sm:gap-5">
                    <label
                      htmlFor={"city"}
                      className="text-sm font-semibold text-[#34446A]"
                    >
                      {"City:"}
                    </label>

                    <select
                      id={"city"}
                      value={cliniccity}
                      onChange={(e) => setClinicCity(e.currentTarget.value)}
                      className="w-full py-1.5 px-4 rounded-xl border border-[#D5DFF0] bg-white text-base text-[#172554] outline-none transition-colors focus:border-[#1A6CFE] focus:ring-2 focus:ring-[#1A6CFE]/10"
                    >
                      <option value="" disabled>
                        {"Select a city"}
                      </option>

                      {citiesData.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.name}
                        </option>
                      ))}
                    </select>

                    <Input
                      id="address"
                      label="Street address:"
                      setValue={setClinicAddress}
                      value={clinicaddress}
                      placeholder="ex: 12 Rue Ibn Sina, Maarif"
                    />
                  </div>
                </div>

                <div className="flex w-full flex-row items-center justify-end gap-5">
                  <ButtonWhite
                    text="Cancel"
                    action={() => {
                      setEditingClinic(false);
                    }}
                    Icon={LuX}
                    type="button"
                  />
                  <ButtonBlue
                    text="Save changes"
                    action={() => {}}
                    Icon={LuFileText}
                    type="submit"
                  />
                </div>
              </div>
            </form>
          ) : (
            <div className="grid w-full grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              <div className="flex w-full justify-start items-center gap-8 col-span-2">
                <div>
                  {clinicData?.logo_url ? (
                    <img
                      className="size-36 sm:size-44 rounded-xl"
                      src={`http://localhost:3000${clinicData?.logo_url}`}
                      alt="clinic logo"
                    />
                  ) : (
                    <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#1a6cfe] to-blue-500 text-white shadow-lg shadow-blue-500/30 ring-4 ring-blue-100 sm:size-20">
                      <LuHospital size={36} />
                    </div>
                  )}
                </div>
                <div className="flex flex-col items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="capitalize text-xl font-bold text-slate-900">
                      {clinicData?.name || "—"}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase text-slate-500">
                      clinic description:
                    </p>
                    <p className="text-base font-bold text-slate-900">
                      {clinicData?.description || "—"}
                    </p>
                  </div>
                  <div className="min-w-0 flex items-center justify-evenly gap-10">
                    <p className="capitalize text-base font-bold text-slate-900 flex items-center gap-2">
                      <LuLocateFixed /> {clinicData?.city?.name || "—"}
                    </p>
                    <p className="capitalize text-base font-bold text-slate-900 flex items-center gap-2">
                      <LuBuilding /> {clinicData?.address || "—"}
                    </p>
                  </div>
                  <div className="min-w-0 flex items-center justify-evenly gap-10">
                    <p className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <LuPhone /> {clinicData?.phone || "—"}
                    </p>
                    <p className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <LuGlobe /> {clinicData?.website || "—"}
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
                    {clinicData &&
                      clinicData?.specialties &&
                      clinicData?.specialties.map((ele, key) => {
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
          )}
        </div>
      </div>
    </>
  );
}
