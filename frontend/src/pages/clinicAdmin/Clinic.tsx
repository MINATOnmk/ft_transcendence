import {
  LuBuilding,
  LuCircleAlert,
  LuFileText,
  LuGlobe,
  LuHospital,
  LuInfo,
  LuLocateFixed,
  LuMapPin,
  LuPhone,
  LuSquarePen,
  LuSquarePlus,
  LuStethoscope,
  LuTrash2,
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
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import axios from "axios";
import { Separator } from "@/components/ui/separator";
import { Controller, useForm } from "react-hook-form";
import {
  clinicFormSchema,
  type clinicFormSchemaType,
} from "@/types/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Spinner } from "@/components/ui/spinner";
import { DashTitle } from "@/components/custom-ui/DashTitle";
import { DeleteClinicDialog } from "@/components/custom-ui/dialogs/DeleteClinicDialog";

const PROFILE_FIELDS: {
  label: string;
  isFilled: (c: ClinicType) => boolean;
}[] = [
  { label: "Name", isFilled: (c) => !!c.name?.trim() },
  { label: "Description", isFilled: (c) => !!c.description?.trim() },
  { label: "Phone", isFilled: (c) => !!c.phone?.trim() },
  { label: "City", isFilled: (c) => !!c.city_id },
  { label: "Address", isFilled: (c) => !!c.address?.trim() },
  { label: "Specialties", isFilled: (c) => (c.specialties?.length ?? 0) > 0 },
  { label: "Website", isFilled: (c) => !!c.website?.trim() },
  { label: "Logo", isFilled: (c) => !!c.logo_url },
];

export default function ClinicPage() {
  const { profile, setProfile } = useAuth();
  const [clinicData, setClinicData] = useState<ClinicType | null>(null);
  const [specialtiesData, setSpecialtiesData] = useState<SpecialtiesType[]>([]);
  const [citiesData, setCitiesData] = useState<CitiesTypes[]>([]);
  const [editingClinic, setEditingClinic] = useState<boolean>(false);
  const [deleteOpen, setDeleteOpen] = useState<boolean>(false);
  const [deleting, setDeleting] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<clinicFormSchemaType>({
    resolver: zodResolver(clinicFormSchema),
    defaultValues: {
      name: "",
      description: "",
      phone: "",
      city_id: "",
      address: "",
      website: "",
      logo: null,
      specialtyIds: [],
    },
  });

  const handleStartEdit = () => {
    setEditingClinic(true);

    if (clinicData) {
      reset({
        name: clinicData.name || "",
        description: clinicData.description || "",
        phone: clinicData.phone || "",
        city_id: clinicData.city_id || "",
        address: clinicData.address || "",
        website: clinicData.website || "",
        logo: null,
        specialtyIds: clinicData.specialties?.map((s) => s.id) || [],
      });
    }
  };

  const missing = PROFILE_FIELDS.filter(
    (f) => !clinicData || !f.isFilled(clinicData),
  ).map((f) => f.label);

  const profileCompleteness = Math.round(
    ((PROFILE_FIELDS.length - missing.length) / PROFILE_FIELDS.length) * 100,
  );

  const onSubmit = async (data: clinicFormSchemaType) => {
    console.log(data);

    if (!profile || !profile.id) {
      toast.error("User profile not found. Please log in again.");
      return;
    }

    const formData = new FormData();
    formData.append("clinic_Admin_id", profile.id);
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("phone", data.phone);
    formData.append("city_id", data.city_id);
    formData.append("address", data.address);
    formData.append("website", data.website ?? "");
    if (!clinicData) formData.append("status", "active");
    if (data.logo) formData.append("logo", data.logo);
    formData.append("specialtyIds", JSON.stringify(data.specialtyIds));
    // console.log(typeof formData.get("specialtyIds"));

    try {
      const res = (
        clinicData
          ? await api.patch(`/clinic/${clinicData.id}`, formData)
          : await api.post("/clinic", formData)
      ).data;

      setClinicData(res.data || null);
      if (profile && "clinic" in profile) {
        setProfile((prev) =>
          prev && "clinic" in prev
            ? { ...prev, clinic: res.data || null }
            : prev,
        );
      }

      setEditingClinic(false);
      toast.success(clinicData ? "Clinic updated." : "Clinic created.");
    } catch (err) {
      if (axios.isCancel(err)) return;
      if (axios.isAxiosError(err)) {
        const message =
          err.response?.data?.message || "Error saving clinic data.";
        console.error("Axios error:", message, err.response?.data);
        toast.error(message);
      } else {
        toast.error("Error saving clinic data. Please try again later.");
        console.error(err);
      }
    }
  };

  const onDeleteClinic = async () => {
    if (!clinicData) return;
    setDeleting(true);
    try {
      await api.delete(`/clinic/${clinicData.id}`);
      setClinicData(null);
        setProfile((prev) => (prev ? { ...prev, clinic: null } : prev));
      reset({
        name: "",
        description: "",
        phone: "",
        city_id: "",
        address: "",
        website: "",
        logo: null,
        specialtyIds: [],
      });
      setEditingClinic(false);
      setDeleteOpen(false);
      toast.success("Clinic deleted successfully.");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Error deleting clinic.");
      } else {
        toast.error("Error deleting clinic. Please try again later.");
        console.error(err);
      }
    } finally {
      setDeleting(false);
    }
  };

  useEffect(() => {
    const getData = async () => {
      if (profile === null || !profile?.id) return;
      try {
        try {
          const [specialties, cities] = await Promise.all([
            api.get("/specialties").then((res) => res.data),
            api.get("/cities").then((res) => res.data),
          ]);
          setSpecialtiesData(specialties.data);
          setCitiesData(cities.data);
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
            if (axios.isCancel(err)) return;
            if (axios.isAxiosError(err)) {
              const statusCode = err.response?.data.statusCode || 400;
              if (statusCode === 404) {
                setClinicData(null);
                return;
              } else {
                throw err;
              }
            }
          });

        if (!resClinic || !resClinic.data) {
          setEditingClinic(true);
        }

        setClinicData(resClinic?.data || null);
        reset({
          name: resClinic?.data.name ?? "",
          description: resClinic?.data.description ?? "",
          phone: resClinic?.data.phone ?? "",
          city_id: resClinic?.data.city_id ?? "",
          address: resClinic?.data.address ?? "",
          website: resClinic?.data.website ?? "",
          specialtyIds: resClinic?.data.specialties ?? [],
        });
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
  }, [profile, reset]);

  return (
    <>
      <DashTitle
        subtitle="CLINIC"
        title="Clinic profile"
        Description="What patients see when they find and book your clinic online."
      />

      <section className="-mt-12 px-6 pb-18 md:px-12 flex flex-col justify-between items-center gap-10">
        <div className="flex w-full flex-col gap-6 lg:flex-row">
          <Card className="min-w-0 flex-1 globale-card-style sm:flex-row sm:items-center">
            <div className="flex shrink-0 items-center gap-4">
              <div
                className="flex size-24 shrink-0 items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(#2563eb ${profileCompleteness}%, #e5e7eb 0)`,
                }}
              >
                <div className="flex size-20 items-center justify-center rounded-full bg-white">
                  <span className="text-lg font-bold text-slate-900">
                    {profileCompleteness}%
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="text-base font-semibold text-slate-900">
                  Profile completeness
                </h3>
                <p className="max-w-56 text-sm text-slate-500">
                  Complete profiles get more online bookings.
                </p>
              </div>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-3 border-t border-slate-200 pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Still missing
              </p>

              {missing.length === 0 ? (
                <p className="text-sm font-medium text-emerald-700">
                  All set. Your clinic profile is complete.
                </p>
              ) : (
                <div className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-x-6 gap-y-2">
                  {missing.map((ele) => (
                    <p
                      key={ele}
                      className="flex items-center gap-2 text-sm font-medium capitalize"
                    >
                      <span className="size-2 shrink-0 rounded-full bg-amber-400" />
                      {ele}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>

        <DeleteClinicDialog
          open={deleteOpen}
          onOpenChange={setDeleteOpen}
          clinicName={clinicData?.name}
          deleting={deleting}
          onConfirm={onDeleteClinic}
        />

        <Card className="w-full globale-card-style">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-slate-900 sm:text-xl">
              My <span className="text-[#1a6cfe]">Clinic</span>
            </CardTitle>
            <CardDescription>How patients reach and find you.</CardDescription>
            {!editingClinic ? (
              <CardAction className="flex gap-2">
                {clinicData && (
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => setDeleteOpen(true)}
                    // className="btnDestructive"
                  >
                    <LuTrash2 /> Delete
                  </Button>
                )}
                <Button
                  type="button"
                  onClick={handleStartEdit}
                  className="btnPrimary"
                >
                  {clinicData ? (
                    <span className="flex items-center gap-2">
                      <LuSquarePen /> Edit
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <LuSquarePlus /> add
                    </span>
                  )}
                </Button>
              </CardAction>
            ) : (
              <CardAction className="flex gap-2">
                <Button
                  type="button"
                  onClick={() => setEditingClinic(false)}
                  className="btnGhost"
                  disabled={isSubmitting}
                >
                  <LuX /> Cancel
                </Button>
                <Button
                  type="submit"
                  className="btnPrimary"
                  disabled={isSubmitting}
                  onClick={handleSubmit(onSubmit)}
                >
                  {isSubmitting ? <Spinner /> : <LuFileText />} Save changes
                </Button>
              </CardAction>
            )}
          </CardHeader>

          <CardContent>
            {editingClinic ? (
              <form onSubmit={handleSubmit(onSubmit)} className="w-full">
                <FieldGroup>
                  <FieldSet>
                    <FieldGroup>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                        <Field>
                          <FieldLabel htmlFor="name">
                            Clinic name
                            <span className="text-red-500 font-extrabold">
                              *
                            </span>
                          </FieldLabel>
                          <Input {...register("name")} />
                          {errors.name && <FieldError errors={[errors.name]} />}
                        </Field>
                        <Controller
                          name="logo"
                          control={control}
                          render={({ field, fieldState }) => (
                            <Field>
                              <FieldLabel htmlFor="logo">Logo</FieldLabel>{" "}
                              <Input
                                id="logo"
                                type="file"
                                accept="image/png,image/jpeg"
                                onChange={(e) =>
                                  field.onChange(e.target.files?.[0] ?? null)
                                }
                              />
                              {fieldState.error && (
                                <FieldError errors={[fieldState.error]} />
                              )}
                            </Field>
                          )}
                        />
                      </div>

                      <Field>
                        <FieldLabel htmlFor="description">
                          About the clinic
                          <span className="text-red-500 font-extrabold">*</span>
                        </FieldLabel>
                        <Textarea {...register("description")} />
                        {errors.description && (
                          <FieldError errors={[errors.description]} />
                        )}
                      </Field>

                      <Controller
                        name="specialtyIds"
                        control={control}
                        render={({ field, fieldState }) => (
                          <Field>
                            <FieldLabel>Specialities offered</FieldLabel>

                            <div className="flex flex-wrap gap-2">
                              {specialtiesData.map((ele) => {
                                const selected = field.value.includes(ele.id);

                                return (
                                  <Badge
                                    key={ele.id}
                                    variant="outline"
                                    onClick={() =>
                                      field.onChange(
                                        selected
                                          ? field.value.filter(
                                              (id) => id !== ele.id,
                                            )
                                          : [...field.value, ele.id], // add
                                      )
                                    }
                                    className={`cursor-pointer ${selected ? "bg-blue-100 text-blue-700" : ""}`}
                                  >
                                    {ele.name}
                                    {selected && <LuX />}
                                  </Badge>
                                );
                              })}
                            </div>

                            {fieldState.error && (
                              <p className="text-sm text-red-500">
                                {fieldState.error.message}
                              </p>
                            )}
                          </Field>
                        )}
                      />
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
                          <Input {...register("phone")} />
                          {errors.phone && (
                            <FieldError errors={[errors.phone]} />
                          )}
                        </Field>
                        <Field>
                          <FieldLabel htmlFor="website">
                            Website (optional)
                          </FieldLabel>
                          <Input {...register("website")} />
                          {errors.website && (
                            <FieldError errors={[errors.website]} />
                          )}
                        </Field>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                        <Field>
                          <Field>
                            <FieldLabel htmlFor="city">
                              City{" "}
                              <span className="font-extrabold text-red-500">
                                *
                              </span>
                            </FieldLabel>
                            <Controller
                              name="city_id"
                              control={control}
                              render={({ field, fieldState }) => (
                                <>
                                  <Select
                                    value={field.value}
                                    onValueChange={(v) =>
                                      field.onChange(v ?? "")
                                    }
                                    items={citiesData.map((c) => ({
                                      value: String(c.id),
                                      label: c.name,
                                    }))}
                                  >
                                    <SelectTrigger id="city" className="w-full">
                                      <SelectValue placeholder="Select a city" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {citiesData.map((o) => (
                                        <SelectItem
                                          key={o.id}
                                          value={String(o.id)}
                                        >
                                          {o.name}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                  {fieldState.error && (
                                    <FieldError errors={[fieldState.error]} />
                                  )}
                                </>
                              )}
                            />
                          </Field>
                        </Field>
                        <Field>
                          <FieldLabel htmlFor="address">
                            Street address
                            <span className="text-red-500 font-extrabold">
                              *
                            </span>
                          </FieldLabel>
                          <Input {...register("address")} />
                          {errors.address && (
                            <FieldError errors={[errors.address]} />
                          )}
                        </Field>
                      </div>
                    </FieldGroup>
                  </FieldSet>

                  {/* <Field orientation="horizontal" className="justify-end">
                    <Button
                      type="button"
                      onClick={() => setEditingClinic(false)}
                      className="btnGhost"
                      disabled={isSubmitting}
                    >
                      <LuX /> Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="btnPrimary"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? <Spinner /> : <LuFileText />} Save changes
                    </Button>
                  </Field> */}
                </FieldGroup>
              </form>
            ) : (
              <>
                {clinicData ? (
                  <div className="flex w-full flex-col gap-6">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                      {clinicData?.logo_url ? (
                        <img
                          className="size-24 shrink-0 rounded-2xl border border-slate-200 object-cover shadow-sm sm:size-28"
                          src={clinicData.logo_url}
                          alt="clinic logo"
                        />
                      ) : (
                        <div className="flex size-24 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#1a6cfe] sm:size-28">
                          <LuHospital size={36} />
                        </div>
                      )}

                      <div className="flex min-w-0 flex-col gap-3">
                        <div className="flex flex-wrap items-center gap-2">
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

                        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
                          <span className="flex items-center gap-1.5">
                            <LuLocateFixed className="size-4 text-slate-400" />
                            {clinicData?.city?.name || "Not Provided"}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <LuBuilding className="size-4 text-slate-400" />
                            {clinicData?.address || "Not Provided"}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <LuPhone className="size-4 text-slate-400" />
                            {clinicData?.phone || "Not Provided"}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <LuGlobe className="size-4 text-slate-400" />
                            {clinicData?.website ? (
                              <a
                                href={clinicData.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-[#1a6cfe]"
                              >
                                {clinicData.website}
                              </a>
                            ) : (
                              "Not Provided"
                            )}
                          </span>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <section className="flex flex-col gap-3">
                      <div className="flex items-center gap-2.5">
                        <LuInfo className="size-4" />
                        <h3 className="text-base font-bold text-slate-900">
                          About the clinic
                        </h3>
                      </div>

                      <div className="sm:pl-10.5">
                        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
                          {clinicData?.description || "Not Provided"}
                        </p>
                      </div>
                    </section>

                    <Separator />

                    <section className="flex flex-col gap-3">
                      <div className="flex items-center gap-2.5">
                        <LuStethoscope className="size-4" />
                        <h3 className="text-base font-bold text-slate-900">
                          Specialties
                        </h3>
                      </div>

                      <div className="sm:pl-10.5">
                        {clinicData?.specialties &&
                          clinicData.specialties.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {clinicData.specialties.map((s) => (
                                <Badge
                                  key={s.id}
                                  variant="outline"
                                  className="border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700"
                                >
                                  {s.name}
                                </Badge>
                              ))}
                            </div>
                          )}
                      </div>
                    </section>

                    {(clinicData?.address || clinicData?.city?.name) && (
                      <>
                        <Separator />
                        <section className="flex flex-col gap-3">
                          <div className="flex items-center gap-2.5">
                            <LuMapPin className="size-4" />
                            <h3 className="text-base font-bold text-slate-900">
                              Location
                            </h3>
                          </div>

                          <div className="sm:pl-10.5">
                            <iframe
                              title="Clinic location"
                              loading="lazy"
                              className="h-64 w-full rounded-xl border border-slate-200 sm:h-80"
                              src={`https://www.google.com/maps?q=${encodeURIComponent(
                                [clinicData?.address, clinicData?.city?.name]
                                  .filter(Boolean)
                                  .join(", "),
                              )}&z=15&output=embed`}
                            />
                          </div>
                        </section>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-4 rounded-2xl px-6 py-12 text-center">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-lg font-bold text-slate-900">
                        No clinic yet
                      </h3>
                      <p className="max-w-md text-sm text-slate-500">
                        Create your clinic profile so patients can find you and
                        book appointments online.
                      </p>
                    </div>
                    <Button
                      type="button"
                      onClick={handleStartEdit}
                      className="btnPrimary"
                    >
                      <LuSquarePlus /> Create clinic
                    </Button>
                    <p className="flex items-center gap-1.5 text-xs text-slate-400">
                      <LuCircleAlert className="size-3.5" />
                      You can only create one clinic per account.
                    </p>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </section>
    </>
  );
}
