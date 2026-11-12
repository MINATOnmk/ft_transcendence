import {
  LuBuilding,
  LuFileText,
  LuGlobe,
  LuHospital,
  LuInfo,
  LuLocateFixed,
  LuMapPin,
  LuPhone,
  LuX,
} from "react-icons/lu";
import { useEffect, useState } from "react";
import type {
  CitiesTypes,
  ClinicType,
  SpecialtiesType,
} from "@/types/UsersTypes";
import api from "@/APIs/api";
import { toast } from "react-toastify";
import { LucideEdit } from "lucide-react";
import { useAuth } from "@/context/useAuth";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import axios from "axios";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ClinicPage() {
  const { profile, setProfile } = useAuth();
  const [clinicData, setClinicData] = useState<ClinicType | null>(null);
  const [specialtiesData, setSpecialtiesData] = useState<SpecialtiesType[]>([]);
  const [citiesData, setCitiesData] = useState<CitiesTypes[]>([]);
  const [editingClinic, setEditingClinic] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);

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
    setSteelMissing([]);
    if (!clinicData || clinicData?.name === null || clinicData?.name === "")
      setSteelMissing((prev) => [...prev, "Name"]);
    if (
      !clinicData ||
      clinicData?.description === null ||
      clinicData?.description === ""
    )
      setSteelMissing((prev) => [...prev, "Description"]);
    if (!clinicData || clinicData?.phone === null || clinicData?.phone === "")
      setSteelMissing((prev) => [...prev, "Phone"]);
    if (
      !clinicData ||
      clinicData?.city_id === null ||
      clinicData?.city_id === ""
    )
      setSteelMissing((prev) => [...prev, "City"]);
    if (
      !clinicData ||
      clinicData?.address === null ||
      clinicData?.address === ""
    )
      setSteelMissing((prev) => [...prev, "Address"]);
    if (
      !clinicData ||
      ("specialties" in clinicData && clinicData?.specialties === undefined) ||
      clinicData?.specialties === null ||
      clinicData?.specialties?.length === 0
    )
      setSteelMissing((prev) => [...prev, "Specialties"]);
    if (
      !clinicData ||
      clinicData?.website === null ||
      clinicData?.website === ""
    )
      setSteelMissing((prev) => [...prev, "Website"]);
    if (
      !clinicData ||
      clinicData?.logo_url === null ||
      clinicData?.logo_url === ""
    )
      setSteelMissing((prev) => [...prev, "Logo"]);
  };

  const calculateProfileCompleteness = (clinicData: ClinicType | null) => {
    const totalFields = 8;
    let filledFields = 0;

    if (clinicData === null) {
      setProfileCompleteness(0);
      return;
    }

    if (clinicData?.name && clinicData?.name !== "") filledFields++;
    if (clinicData?.description && clinicData?.description !== "")
      filledFields++;
    if (clinicData?.phone && clinicData?.phone !== "") filledFields++;
    if (clinicData?.city_id && clinicData?.city_id !== "") filledFields++;
    if (clinicData?.address && clinicData?.address !== "") filledFields++;
    if (clinicData?.specialties && clinicData?.specialties?.length > 0)
      filledFields++;
    if (clinicData?.website && clinicData?.website !== "") filledFields++;
    if (clinicData?.logo_url && clinicData?.logo_url !== "") filledFields++;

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

    if (clinicspecialties.length === 0) {
      toast.error("Please select at least one specialty.");
      return;
    } else {
      clinicspecialties.forEach((s) => formData.append("specialtyIds", s.id));
    }

    try {
      setSaving(true);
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
      calculateProfileCompleteness(res.data || null);
      unfilledFields(res.data || null);
      if (profile && "clinic" in profile) {
        setProfile((prev) => {
          if (!prev || !("clinic" in prev)) return prev;
          return { ...prev, clinic: res?.data || null };
        });
      }

      setEditingClinic(false);
      setSaving(false);
      toast.success(clinicData ? "Clinic updated." : "Clinic created.");
    } catch (err) {
      if (axios.isCancel(err)) return;
      if (axios.isAxiosError(err)) {
        toast.error(
          err.response?.data?.message ||
            "Error saving clinic data. Please try again later.",
        );
        setClinicData(null);
        setEditingClinic(true);
      } else {
        toast.error("Error saving clinic data. Please try again later.");
        console.error(err);
      }
    }
  };

  useEffect(() => {
    if (profile === null || !profile?.id) return;

    const getData = async () => {
      try {
        try {
          const [specialties, cities] = await Promise.all([
            api.get("/specialties"),
            api.get("/cities"),
          ]);
          setSpecialtiesData(specialties.data.data);
          setCitiesData(cities.data.data);
        } catch (err) {
          if (axios.isCancel(err)) return;
          if (axios.isAxiosError(err)) {
            toast.error(
              err.response?.data?.message ||
                "Error fetching specialties or cities data. Please try again later.",
            );
            setClinicData(null);
            setEditingClinic(true);
          } else {
            toast.error(
              "Error fetching specialties or cities data. Please try again later.",
            );
            console.error(err);
          }
        }

        const resClinic = await api
          .get(`/clinic/byAdmin/${profile?.id}`)
          .then((res) => res.data)
          .catch((err) => {
            const statusCode = err.response?.data.statusCode || 400;
            if (statusCode === 404) {
              setClinicData(null);
              calculateProfileCompleteness(null);
              unfilledFields(null);
              return;
            } else {
              throw err;
            }
          });

        if (!resClinic || !resClinic.data) {
          setEditingClinic(true);
        }

        setClinicData(resClinic?.data || null);
        unfilledFields(resClinic?.data || null);
        calculateProfileCompleteness(resClinic?.data || null);
      } catch (err) {
        if (axios.isCancel(err)) return;
        if (axios.isAxiosError(err)) {
          toast.error(
            err.response?.data?.message ||
              "Error fetching specialties or cities data. Please try again later.",
          );
          setClinicData(null);
          setEditingClinic(true);
        } else {
          toast.error(
            "Error fetching specialties or cities data. Please try again later.",
          );
          console.error(err);
        }
      }
    };

    getData();
  }, [profile]);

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
        <Card className="w-full rounded-2xl border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-3xl font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Clinic <span className="text-[#1a6cfe]">profile</span>
            </CardTitle>
            <CardDescription>
              What patients see when they find and book your clinic online.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="w-full rounded-2xl border-slate-200 shadow-sm flex-col">
          <CardHeader>
            <CardTitle>
              <Progress value={profileCompleteness} className="w-full max-w-sm">
                <ProgressLabel>Profile completeness</ProgressLabel>
                <ProgressValue />
              </Progress>
            </CardTitle>
            <CardDescription className="flex flex-col items-start justify-between gap-1">
              <p className="text-sm text-slate-500">
                Complete profiles get more online bookings.
              </p>
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-start gap-5 sm:flex-row">
            <div className="flex w-full flex-col items-start justify-between gap-2.5 lg:w-auto lg:border-l lg:border-slate-200 lg:pl-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                STILL MISSING
              </p>
              <div className="grid w-full grid-cols-1 gap-x-10 sm:grid-cols-2 md:grid-cols-3">
                {steelMissing.map((ele, key) => (
                  <p
                    key={key}
                    className="flex items-center justify-start gap-2 text-sm font-medium capitalize"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400" />
                    {ele}
                  </p>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="w-full rounded-2xl border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-slate-900 sm:text-xl">
              My <span className="text-[#1a6cfe]">Clinic</span>
            </CardTitle>
            <CardDescription>How patients reach and find you.</CardDescription>
            {!editingClinic && (
              <CardAction>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleStartEdit}
                  className="border-blue-200 bg-blue-50 text-[#1a6cfe] hover:bg-blue-100"
                >
                  <LucideEdit /> Edit
                </Button>
              </CardAction>
            )}
          </CardHeader>

          <CardContent>
            {editingClinic ? (
              <form onSubmit={(e) => handleSubmit(e)} className="w-full">
                <FieldGroup>
                  <FieldSet>
                    <FieldGroup>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                        <Field>
                          <FieldLabel htmlFor="clinic-name">
                            Clinic name
                            <span className="text-red-500 font-extrabold">
                              *
                            </span>
                          </FieldLabel>
                          <Input
                            id="clinic-name"
                            placeholder="Enter your name"
                            value={clinicname}
                            onChange={(e) => setClinicName(e.target.value)}
                          />
                        </Field>
                        {/* shadcn has no file upload, so this is Input type="file" */}
                        <Field>
                          <FieldLabel htmlFor="logo">
                            Logo
                            <span className="text-red-500 font-extrabold">
                              *
                            </span>
                          </FieldLabel>
                          <Input
                            id="logo"
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              setClinicLogo(e.target.files?.[0] ?? null)
                            }
                          />
                        </Field>
                      </div>

                      <Field>
                        <FieldLabel htmlFor="description">
                          About the clinic
                          <span className="text-red-500 font-extrabold">*</span>
                        </FieldLabel>
                        <Textarea
                          id="description"
                          placeholder="Two or three sentences patients read on your public page."
                          value={clinicdescription}
                          onChange={(e) => setClinicDescription(e.target.value)}
                        />
                      </Field>

                      <Field>
                        <FieldLabel>
                          Specialities offered
                          <span className="text-red-500 font-extrabold">*</span>
                        </FieldLabel>
                        <div className="flex flex-wrap items-center gap-2">
                          {specialtiesData &&
                            specialtiesData.map((ele, key) => (
                              <Badge
                                key={key}
                                variant="outline"
                                onClick={() => handleSpecialties(ele)}
                                className={`cursor-pointer select-none gap-1.5 px-3 py-1.5 text-sm font-medium transition duration-200 active:scale-95 ${
                                  isIn(ele.name)
                                    ? "border-blue-400 bg-blue-100 text-blue-700 hover:bg-blue-200"
                                    : "border-slate-300 bg-slate-50 text-slate-600 hover:bg-slate-100"
                                }`}
                              >
                                {ele.name}
                                <LuX
                                  className={
                                    isIn(ele.name) ? "visible" : "invisible"
                                  }
                                />
                              </Badge>
                            ))}
                        </div>
                      </Field>
                    </FieldGroup>

                    <FieldGroup>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                        <Field>
                          <FieldLabel htmlFor="phone">
                            Phone number
                            <span className="text-red-500 font-extrabold">
                              *
                            </span>
                          </FieldLabel>
                          <Input
                            id="phone"
                            placeholder="Enter your Phone number"
                            value={clinicphone}
                            onChange={(e) => setClinicPhone(e.target.value)}
                          />
                        </Field>
                        <Field>
                          <FieldLabel htmlFor="website">
                            Website (optional)
                          </FieldLabel>
                          <Input
                            id="website"
                            placeholder="ex: https://www.clinic.ma"
                            value={clinicwebsite}
                            onChange={(e) => setClinicWebsite(e.target.value)}
                          />
                        </Field>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                        <Field>
                          <FieldLabel htmlFor="city">
                            City
                            <span className="text-red-500 font-extrabold">
                              *
                            </span>
                          </FieldLabel>
                          <Select
                            value={cliniccity}
                            onValueChange={(v) => setClinicCity(v ?? "")}
                            items={citiesData.map((c) => ({
                              value: String(c.id),
                              label: c.name,
                            }))}
                          >
                            <SelectTrigger id="city" className="w-full">
                              <SelectValue placeholder="Select a city" />
                            </SelectTrigger>
                            <SelectContent>
                              {citiesData.map((option) => (
                                <SelectItem
                                  key={option.id}
                                  value={String(option.id)}
                                >
                                  {option.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </Field>
                        <Field>
                          <FieldLabel htmlFor="address">
                            Street address
                            <span className="text-red-500 font-extrabold">
                              *
                            </span>
                          </FieldLabel>
                          <Input
                            id="address"
                            placeholder="ex: 12 Rue Ibn Sina, Maarif"
                            value={clinicaddress}
                            onChange={(e) => setClinicAddress(e.target.value)}
                          />
                        </Field>
                      </div>
                    </FieldGroup>
                  </FieldSet>

                  <Field orientation="horizontal" className="justify-end">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setEditingClinic(false)}
                    >
                      <LuX /> Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#1a6cfe] hover:bg-[#1a6cfe]/90"
                      disabled={saving}
                    >
                      <LuFileText /> Save changes
                    </Button>
                  </Field>
                </FieldGroup>
              </form>
            ) : (
              <div className="grid w-full grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                  <Avatar className="size-24 rounded-2xl border-4 border-white bg-white shadow-md sm:size-28">
                    <AvatarImage
                      src={
                        clinicData?.logo_url
                          ? `http://localhost:3000${clinicData.logo_url}`
                          : undefined
                      }
                      alt={`${clinicData?.name ?? "Clinic"} logo`}
                      className="object-cover"
                    />
                    <AvatarFallback className="rounded-2xl bg-blue-50 text-[#1a6cfe]">
                      <LuHospital size={36} />
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0 flex flex-col items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-5">
                      <h2 className="truncate text-2xl font-bold capitalize text-slate-900">
                        {clinicData?.name || "Unnamed clinic"}
                      </h2>
                      {clinicData?.status && (
                        <Badge
                          variant="outline"
                          className={
                            clinicData.status === "active"
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                              : "border-amber-200 bg-amber-50 text-amber-700"
                          }
                        >
                          <span
                            className={`size-1.5 rounded-full ${
                              clinicData.status === "active"
                                ? "bg-emerald-500"
                                : "bg-amber-500"
                            }`}
                          />
                          <span className="capitalize">
                            {clinicData.status}
                          </span>
                        </Badge>
                      )}
                    </div>

                    <div className="flex flex-row items-start justify-start gap-5">
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                        <LuMapPin className="size-4" />
                        {clinicData?.city?.name || "City not set"}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                        <LuBuilding className="size-4" />
                        {clinicData?.address || "Address not set"}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                        <LuPhone className="size-4" />
                        {clinicData?.phone || "Phone not set"}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                        <LuGlobe className="size-4" />
                        {clinicData?.website || "Website not set"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                  <div className="min-w-0">
                    <h5 className="flex items-center gap-2 text-base font-semibold capitalize text-slate-900">
                      <LuInfo /> About the{" "}
                      <span className="text-[#1a6cfe]">clinic</span>
                    </h5>
                    <p className="mt-1 text-sm text-slate-500">
                      {clinicData?.description || "No description provided."}
                    </p>
                  </div>
                </div>

                <div className="col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                  <div className="min-w-0">
                    <h5 className="flex items-center gap-2 text-base font-semibold capitalize text-slate-900">
                      <LuInfo /> Specialties of the{" "}
                      <span className="text-[#1a6cfe]">clinic</span>
                    </h5>
                    <div className="flex flex-wrap items-start justify-start gap-2">
                      {clinicData?.specialties?.map((ele, key) => (
                        <Badge
                          key={key}
                          variant="outline"
                          className="border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 hover:bg-blue-100"
                        >
                          {ele.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="col-span-2 flex w-full items-center justify-start gap-8">
                  <div>
                    {clinicData?.logo_url ? (
                      <img
                        className="size-36 rounded-xl sm:size-44"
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
                    <p className="min-w-0 text-xl font-bold capitalize text-slate-900">
                      {clinicData?.name || "—"}
                    </p>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        clinic description:
                      </p>
                      <p className="text-base font-bold text-slate-900">
                        {clinicData?.description || "—"}
                      </p>
                    </div>
                    <div className="flex min-w-0 items-center justify-evenly gap-10">
                      <p className="flex items-center gap-2 text-base font-bold capitalize text-slate-900">
                        <LuLocateFixed /> {clinicData?.city?.name || "—"}
                      </p>
                      <p className="flex items-center gap-2 text-base font-bold capitalize text-slate-900">
                        <LuBuilding /> {clinicData?.address || "—"}
                      </p>
                    </div>
                    <div className="flex min-w-0 items-center justify-evenly gap-10">
                      <p className="flex items-center gap-2 text-base font-bold text-slate-900">
                        <LuPhone /> {clinicData?.phone || "—"}
                      </p>
                      <p className="flex items-center gap-2 text-base font-bold text-slate-900">
                        <LuGlobe /> {clinicData?.website || "—"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-base font-bold capitalize text-slate-900">
                      Specialties:
                    </p>
                    <div className="flex flex-wrap items-start justify-start gap-2">
                      {clinicData?.specialties?.map((ele, key) => (
                        <Badge
                          key={key}
                          variant="outline"
                          className="border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 hover:bg-blue-100"
                        >
                          {ele.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="w-full sm:col-span-2">
                  <iframe
                    className="h-64 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm sm:h-80 lg:h-96"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1662.4267417707533!2d-7.556201676399537!3d33.557182899031744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda633302fdaaaab%3A0x5c416efa72c15d10!2z2K3Yr9mK2YLYqSDYrdmKINmE2KfZhNipINmF2LHZitmF!5e0!3m2!1sen!2sma!4v1792428684296!5m2!1sen!2sma"
                    width="600"
                    height="450"
                    style={{ border: 0 }}
                  ></iframe>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
