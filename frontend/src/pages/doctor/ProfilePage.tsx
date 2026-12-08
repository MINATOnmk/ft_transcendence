import api from "@/APIs/api";
import { ModalResetPassword } from "@/components/custom-ui/ChangePassModal";
import { DashTitle } from "@/components/custom-ui/DashTitle";
import {
    ModalDeleteAccount,
  SettingCard,
  type SettingType,
} from "@/components/custom-ui/SettingCard";
import TwoFactorSettings from "@/components/custom-ui/TwoFactorSettings";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/context/useAuth";
import {
  ProfileDoctorUserSchema,
  type ProfileDoctorUserSchemaType,
} from "@/types/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
    LuBookOpen,
  LuGlobe,
  LuIdCard,
  LuKeyRound,
  LuMail,
  LuPhone,
  LuSave,
  LuSquarePen,
  LuStar,
  LuTrash,
  LuUserRoundPen,
  LuX,
} from "react-icons/lu";
import { toast } from "react-toastify";

const STYLE_BOX = "rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3";
const STYLE_LABEL =
  "flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500";

const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || error.message;
  }
  return "Something went wrong";
};

const LANGUAGES = [
  "Arabic",
  "French",
  "English",
  "Amazigh",
  "Spanish",
  "German",
  "Italian",
  "Portuguese",
  "Turkish",
  "Russian",
  "Chinese",
];
export default function Profile() {
  const { setUser, setProfile, profile } = useAuth();
  const [ ClinicSpecialities, setClinicSpecialities ] = useState([]);

  const [editingProfile, setEditingProfile] = useState(false);
  const [is2FAEnabled, setIs2FAEnabled] = useState(profile?.user?.twoFactorEnabled ?? false);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [resetPasswordOpen, setResetPasswordOpen] = useState(false);
  const SETTINGLIST: SettingType[] = [
    {
      title: "Change password",
      description: "Update your password to keep your account secure",
      Icon: LuKeyRound,
      color: "border-yellow-200 bg-yellow-50 text-yellow-600",
      action: () => setResetPasswordOpen(true)
    },
    {
      title: "Delete Account",
      description: "Permanently remove all data and access",
      Icon: LuTrash,
      color: "border-red-200 bg-red-50 text-red-600",
      action: () => setDeleteOpen(true),
    },
  ];

  const phone = profile && "phone" in profile ? profile.phone : null;
  const cin = profile && "cin" in profile ? profile.cin : null;
  const bio = profile && "about" in profile ? profile.about : null;
  const education = profile && "education" in profile ? profile.education : null;
    const language: string[] =
    profile && "language" in profile && profile.language
    ? profile.language.split("|")
    : [];  
    const specialty = profile && "specialty" in profile ? profile.specialty : null;

  const getFormValues = () => ({
    first_name: profile?.first_name ?? "",
    last_name: profile?.last_name ?? "",
    email: profile?.user?.email ?? "",
    phone: phone ?? "",
    cin: cin ?? "",
    education: education ?? "",
    about: bio ?? "",
    specialtyId: specialty?.id ?? "",
    photo: null,
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors, isSubmitting }, 
  } = useForm<ProfileDoctorUserSchemaType>({
    resolver: zodResolver(ProfileDoctorUserSchema),
    defaultValues: getFormValues(),
  });

  const onSubmit = async (data: ProfileDoctorUserSchemaType) => {
    console.log("Submitting form data:", data);
    if (!profile?.id) {
      toast.error("User profile not found. Please log in again.");
      return;
    }

    const formData = new FormData();
    formData.append("first_name", data.first_name);
    formData.append("last_name", data.last_name);
    formData.append("phone", data.phone);
    formData.append("cin", data.cin);
    formData.append("email", data.email);
    formData.append("about", data.about);
    formData.append("education", data.education);
    formData.append("specialty_id", data.specialtyId);

    if (data.languages && data.languages.length > 0) {
      formData.append("language", data.languages.join("|"));
    }
    if (data.photo) formData.append("picture", data.photo);

    try {
      const res = await api
        .patch(`/doctor/${profile.id}`, formData)
        .then((response) => response.data.data);

      setProfile((prev) => (prev ? { ...prev, ...res } : prev));
      setUser((prev) => (prev ? { ...prev, email: res.user.email } : prev));

      toast.success("Profile updated successfully!");
      setEditingProfile(false);
    } catch (error) {
      toast.error(`Error updating profile: ${getErrorMessage(error)}`);
    }
  };

  const infoItems = [
    { label: "Email", value: profile?.user?.email, icon: <LuMail /> },
    { label: "Phone", value: phone, icon: <LuPhone /> },
    { label: "CIN", value: cin, icon: <LuIdCard /> },
    { label: "Language", value: language.join(", "), icon: <LuGlobe /> },
    { label: "Education", value: education, icon: <LuBookOpen /> },
    { label: "Specialty", value: specialty?.name ?? "", icon: <LuStar /> },
  ];

  const formFields = [
    {
      name: "first_name",
      label: "First Name",
      placeholder: "Enter your first name",
    },
    {
      name: "last_name",
      label: "Last Name",
      placeholder: "Enter your last name",
    },
    { name: "email", label: "Email", placeholder: "Enter your email" },
    { name: "phone", label: "Phone", placeholder: "Enter your phone number" },
    { name: "cin", label: "CIN", placeholder: "Enter your CIN" },
    { name: "education", label: "Education", placeholder: "Enter your education" },
  ] as const;

  useEffect(() => {
      const getClinic = async () => {
          if (!profile) return;
      
          const clinicId = ("clinic_id" in profile) ? profile?.clinic_id : null;
          if (clinicId) {
            const res = await api.get(`/clinic/${clinicId}`).then((response) => response.data.data);
            setClinicSpecialities(res?.specialties || []);
          }
    }

    getClinic();
    
  }, [profile]);

  return (
    <>
      <DashTitle
        subtitle="personal"
        title="Personal Settings"
        Description={`${profile?.first_name ? `${profile.first_name} ${profile.last_name} — ` : ""}keep your personal information up to date.`}
      />

      <section className="-mt-12 flex flex-col items-center justify-between gap-10 px-6 pb-18 md:px-12">
        <Card className="w-full globale-card-style">
          <CardHeader>
            <CardTitle className="text-lg font-bold tracking-tight text-ink">
              My profile Information
            </CardTitle>
            <CardDescription className="text-sm text-ink-soft">
              Your personal account details and information
            </CardDescription>

            <CardAction className="flex gap-3">
              {editingProfile ? (
                <>
                  {!isSubmitting && (
                    <Button
                      type="button"
                      className="btnGhost"
                      onClick={() => setEditingProfile(false)}
                    >
                      Cancel
                    </Button>
                  )}
                  <Button
                    type="button"
                    className="btnPrimary"
                    disabled={isSubmitting}
                    onClick={handleSubmit(onSubmit)}
                  >
                    {isSubmitting ? <Spinner /> : <LuSave />} Save
                  </Button>
                </>
              ) : (
                <Button
                  type="button"
                  className="btnPrimary"
                  onClick={() => {
                    reset(getFormValues());
                    setEditingProfile(true);
                  }}
                >
                  <LuSquarePen /> Edit
                </Button>
              )}
            </CardAction>
          </CardHeader>

          <CardContent>
            {editingProfile ? (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-full space-y-5"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {formFields.map((field) => (
                        <Field key={field.name}>
                        <FieldLabel htmlFor={field.name}>
                            {field.label}
                        </FieldLabel>
                        <Input
                            id={field.name}
                            type="text"
                            placeholder={field.placeholder}
                            {...register(field.name)}
                        />
                        {errors[field.name] && (
                            <FieldError errors={[errors[field.name]]} />
                        )}
                        </Field>
                    ))}

                    <Field>
                        <FieldLabel htmlFor="about">About</FieldLabel>
                        <Textarea
                            id="about"
                            rows={4}
                            placeholder="Tell us a little about yourself..."
                            className="field-sizing-fixed resize-none"
                            {...register("about")}
                        />
                        {errors.about && <FieldError errors={[errors.about]} />}
                    </Field>


                  <Field>
                    <FieldLabel htmlFor="photo">Profile picture</FieldLabel>
                    <Input
                      id="photo"
                      type="file"
                      accept="image/png,image/jpeg"
                      onChange={(e) => setValue("photo", e.target.files?.[0])}
                    />
                    {errors.photo && <FieldError errors={[errors.photo]} />}
                  </Field>

                    <Controller
                        name="specialtyId"
                        control={control}
                        render={({ field, fieldState }) => (
                        <Field>
                            <FieldLabel>Specialities offered</FieldLabel>

                            <div className="flex flex-wrap gap-2">
                            {ClinicSpecialities && ClinicSpecialities.map((ele: { id: string; name: string }) => {
                                const selected = field.value === ele.id;
                                return (
                                <Badge
                                    key={ele.id}
                                    variant="outline"
                                    onClick={() =>
                                    field.onChange(selected ? "" : ele.id)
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

                    <Controller
                    name="languages"
                    control={control}
                    render={({ field, fieldState }) => (
                        <Field>
                            <FieldLabel>Languages spoken</FieldLabel>

                            <div className="flex flex-wrap gap-2">
                                {LANGUAGES.map((ele) => {
                                    let current = language || [];

                                    const selected = current.includes(ele);

                                    const toggle = () => {
                                        if (selected) {
                                            current = current.filter((l) => l !== ele)
                                            field.onChange(current);
                                        } else {
                                            current.push(ele);
                                            field.onChange(current);
                                        }
                                    };

                                    return (
                                        <Badge
                                            key={ele}
                                            variant="outline"
                                            onClick={toggle}
                                            className={`cursor-pointer ${
                                                selected ? "bg-blue-100 text-blue-700" : ""
                                            }`}
                                        >
                                            {ele}
                                            {selected && <LuX />}
                                        </Badge>
                                    );
                                })}
                            </div>

                            {fieldState.error && (
                                <p className="text-sm text-red-500">{fieldState.error.message}</p>
                            )}
                        </Field>
                    )}
                    />
                </div>
              </form>
            ) : (
              <div className="flex w-full flex-col gap-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                  <Avatar className="size-24 shrink-0 ring-4 ring-blue-100 md:size-28">
                    <AvatarImage
                      src={profile?.photo_url}
                      alt="Profile picture"
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-blue-100 text-2xl font-extrabold text-blue-700">
                      {profile?.first_name?.[0]?.toUpperCase()}
                      {profile?.last_name?.[0]?.toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex min-w-0 flex-col items-start gap-2">
                    <p className="max-w-full truncate text-2xl font-extrabold tracking-tight text-(--text-primary-color) lg:text-3xl">
                      {profile?.first_name} {profile?.last_name}
                    </p>
                    <Badge
                      variant="secondary"
                      className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700 hover:bg-blue-100"
                    >
                      {profile?.user?.role === "doctor"
                        ? "Doctor"
                        : "N/A"}
                    </Badge>
                  </div>
                </div>

                <div className={STYLE_BOX}>
                  <p className={STYLE_LABEL}>
                    <LuUserRoundPen /> Bio
                    </p>
                  <p
                    className={`mt-1 text-sm leading-relaxed ${bio ? "text-slate-900" : "text-slate-400"}`}
                    >
                    {bio || "Not provided"}
                  </p>
                </div>

                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {infoItems.map((item) => (
                    <div key={item.label} className={`min-w-0 ${STYLE_BOX}`}>
                      <dt className={STYLE_LABEL}>
                        {item.icon} {item.label}
                      </dt>
                      <dd
                        className={`mt-1 break-all text-sm font-semibold ${item.value ? "text-slate-900" : "text-slate-400"}`}
                      >
                        {item.value || "Not provided"}
                      </dd>
                    </div>
                  ))}
                </dl>

              </div>
            )}
          </CardContent>
        </Card>

          <Card className="w-full globale-card-style">
             <TwoFactorSettings is2FAEnabled={is2FAEnabled} setIs2FAEnabled={setIs2FAEnabled}/>
          </Card>

        <Card className="w-full globale-card-style">
          <CardHeader>
            <CardTitle className="text-lg font-bold tracking-tight text-ink">
              Preferences & tools
            </CardTitle>
            <CardDescription className="text-sm text-ink-soft">
              Security, billing and team options
            </CardDescription>
          </CardHeader>

          <CardContent className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SETTINGLIST.map((setting) => (
              <SettingCard
                key={setting.title}
                title={setting.title}
                description={setting.description}
                action={setting.action}
                color={setting.color}
                Icon={setting.Icon}
              />
            ))}
            <ModalDeleteAccount open={deleteOpen} onOpenChange={setDeleteOpen} />
            <ModalResetPassword open={resetPasswordOpen} onOpenChange={setResetPasswordOpen} />
          </CardContent>
        </Card>

      </section>
    </>
  );
}
