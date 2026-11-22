import api from "@/APIs/api";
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
import { useAuth } from "@/context/useAuth";
import {
  settingsFormSchema,
  type settingsFormSchemaType,
} from "@/types/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { LucideEdit } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import type { IconType } from "react-icons";
import {
  LuIdCard,
  LuPhone,
  LuMail,
  LuUserRoundPen,
  LuArrowRightToLine,
  LuShieldCheck,
  LuKeyRound,
  LuSave,
  LuX,
} from "react-icons/lu";
import { toast } from "react-toastify";

interface SettingType {
  title: string;
  description: string;
  Icon: IconType;
  color: string;
  action: () => void;
}

const SETTINGLIST: SettingType[] = [
  {
    title: "Talk to Staff",
    description: "Message your team or send announcements",
    Icon: LuUserRoundPen,
    color: "border-blue-200 bg-blue-50 text-[#1a6cfe]",
    action: () => {
      console.log("Navigating to Talk to Staff");
    },
  },
  {
    title: "2 factor authentication",
    description: "Add an extra layer of security to your account",
    Icon: LuShieldCheck,
    color: "border-green-200 bg-green-50 text-green-600",
    action: () => {
      console.log("Navigating to Security");
    },
  },
  {
    title: "forgot password",
    description: "Reset your password and recover your account",
    Icon: LuKeyRound,
    color: "border-yellow-200 bg-yellow-50 text-yellow-600",
    action: () => {
      console.log("Navigating to Security");
    },
  },
  {
    title: "Delete Account",
    description: "Permanently remove all data and access",
    Icon: LuUserRoundPen,
    color: "border-red-200 bg-red-50 text-red-600",
    action: () => {
      console.log("Navigating to Delete Account");
    },
  },
];

const SettingCard = ({
  title,
  description,
  action,
  color,
  Icon,
}: SettingType) => {
  return (
    <Card className={`cursor-pointer ${color}`} onClick={() => action()}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm font-bold capitalize text-slate-900">
          <Icon />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
        <CardAction>
          <Button variant="link">
            <LuArrowRightToLine />
          </Button>
        </CardAction>
      </CardHeader>
    </Card>
  );
};

export default function Settings() {
  const { user, setProfile, profile } = useAuth();
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<settingsFormSchemaType>({
    resolver: zodResolver(settingsFormSchema),
    defaultValues: {
      first_name: profile?.first_name ?? "",
      last_name: profile?.last_name ?? "",
      email: profile?.user?.email ?? "",
      phone:
        profile && "phone" in profile && profile?.phone ? profile?.phone : "",
      cin: profile && "cin" in profile && profile?.cin ? profile?.cin : "",
    },
  });

  const [editingProfile, setEditingProfile] = useState(false);

  const onSubmit = async (data: settingsFormSchemaType) => {
    console.log(data);

    const profileId = profile?.id;
    if (!profile || !profileId) {
      toast.error("User profile not found. Please log in again.");
      return;
    }

    const profileformData = new FormData();
    profileformData.append("first_name", data.first_name);
    profileformData.append("last_name", data.last_name);
    profileformData.append("phone", data.phone);
    profileformData.append("cin", data.cin);
    if (data.photo) profileformData.append("picture", data.photo);

    const userFormData = new FormData();
    userFormData.append("email", data.email);

    try {
      const resProfile = await api
        .patch(`/clinic-admin/${profileId}`, profileformData)
        .then((res) => res.data);

      console.log("Profile updated successfully:", resProfile);

      setProfile((prevProfile) => {
        if (!prevProfile) return prevProfile;
        return {
          ...prevProfile,
          first_name: resProfile.data.first_name,
          last_name: resProfile.data.last_name,
          phone: resProfile.data.phone,
          cin: resProfile.data.cin,
          photo_url: resProfile.data.photo_url,
        };
      });

      setEditingProfile(false);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        toast.error(
          `${error.response.data.message || "An error occurred while updating your profile."}`,
        );
        console.error("Error updating profile:", error.response?.data ?? error);
      } else {
        console.error("Unexpected error:", error);
        toast.error("An error occurred while updating your profile.");
      }
    }
  };

  return (
    <>
      <section className="w-full bg-[#e9f1ff] px-6 pb-22 pt-16 md:px-12">
        <div className="text-xs font-semibold tracking-[0.12em] text-[#3d5a99]">
          SETTINGS
        </div>
        <h1 className="mb-3.5 mt-3 text-[40px] font-extrabold leading-[1.1] tracking-tight md:text-5xl">
          personal <span className="text-[#2563eb]">Settings</span>
        </h1>
        <p className="max-w-140 text-base leading-relaxed text-ink-soft">
          {profile && profile.first_name
            ? `${profile.first_name} ${profile.last_name} — `
            : ""}
          keep your personal information up to date.
        </p>
      </section>

      <section className="-mt-12 px-6 pb-18 md:px-12 flex flex-col justify-between items-center gap-10">
        <Card className="w-full globale-card-style">
          <CardHeader>
            <CardTitle className="text-lg font-bold tracking-tight text-ink">
              My profile
            </CardTitle>
            <CardDescription className="text-sm text-ink-soft">
              Your personal account details
            </CardDescription>
            {editingProfile ? (
              <CardAction className="flex gap-3">
                {!isSubmitting && (
                  <Button
                    type="button"
                    className="btnGhost"
                    disabled={isSubmitting}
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
                  {isSubmitting ? "Saving…" : "Save"}
                </Button>
              </CardAction>
            ) : (
              <CardAction>
                <Button
                  type="button"

                  className="btnPrimary"
                  onClick={() => {
                    reset({
                      first_name: profile?.first_name ?? "",
                      last_name: profile?.last_name ?? "",
                      email: profile?.user?.email ?? "",
                      phone:
                        profile && "phone" in profile && profile?.phone
                          ? profile?.phone
                          : "",
                      cin:
                        profile && "cin" in profile && profile?.cin
                          ? profile?.cin
                          : "",
                    });
                    setEditingProfile(true);
                  }}
                  disabled={isSubmitting}
                >
                  Edit
                </Button>
              </CardAction>
            )}
          </CardHeader>

          <CardContent>
            {editingProfile && profile ? (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-full space-y-5"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="first-name">First Name</FieldLabel>
                    <Input
                      id="first-name"
                      type="text"
                      placeholder="Enter your first name"
                      {...register("first_name")}
                    />
                    {errors.first_name && (
                      <FieldError errors={[errors.first_name]} />
                    )}
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="last-name">last Name</FieldLabel>
                    <Input
                      id="last-name"
                      type="text"
                      placeholder="Enter your last name"
                      {...register("last_name")}
                    />
                    {errors.last_name && (
                      <FieldError errors={[errors.last_name]} />
                    )}
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="email">email</FieldLabel>
                    <Input
                      id="email"
                      type="text"
                      placeholder="Enter your email"
                      {...register("email")}
                    />
                    {errors.email && <FieldError errors={[errors.email]} />}
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="phone">Phone</FieldLabel>
                    <Input
                      id="phone"
                      type="text"
                      placeholder="Enter your phone number"
                      {...register("phone")}
                    />
                    {errors.phone && <FieldError errors={[errors.phone]} />}
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="cin">CIN</FieldLabel>
                    <Input
                      id="cin"
                      type="text"
                      placeholder="Enter your CIN"
                      {...register("cin")}
                    />
                    {errors.cin && <FieldError errors={[errors.cin]} />}
                  </Field>
                  <Field>
                    <Controller
                      name="photo"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Field>
                          <FieldLabel htmlFor="photo">
                            profile picture
                          </FieldLabel>{" "}
                          <Input
                            id="photo"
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
                  </Field>
                </div>
              </form>
            ) : (
              <div className="flex w-full flex-col gap-6">
                <div className="flex items-center gap-4">
                  <Avatar size="default" className="h-20 w-20 shrink-0">
                    <AvatarImage
                      src={`http://localhost:3000${profile?.photo_url}`}
                      alt="Profile picture"
                    />
                    <AvatarFallback>
                      {profile?.first_name[0] ?? ""}{" "}
                      {profile?.last_name[0] ?? ""}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex min-w-0 flex-col items-start gap-1.5">
                    <p className="max-w-full truncate text-base font-bold text-slate-900">
                      {profile?.first_name} {profile?.last_name}
                    </p>
                    <Badge variant="secondary" className="uppercase">
                      {profile?.user?.role === "clinic_admin"
                        ? "Clinic Admin"
                        : "N/A"}
                    </Badge>
                  </div>
                </div>

                <div className="grid w-full grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-3">
                  <div className="min-w-0 sm:col-span-3">
                    <p className="text-sm text-slate-500 flex justify-start items-center gap-1">
                      <LuUserRoundPen /> Bio
                    </p>
                    <p className="text-sm font-medium text-slate-900">
                      {!profile || !("bio" in profile) || profile?.bio === null
                        ? "N/A"
                        : profile?.bio}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm text-slate-500 flex justify-start items-center gap-1">
                      <LuMail /> Email
                    </p>
                    <p className="break-all text-sm font-medium text-slate-900">
                      {!user || !("email" in user) || user?.email === null
                        ? "N/A"
                        : user?.email}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm text-slate-500 flex justify-start items-center gap-1">
                      <LuPhone /> Phone
                    </p>
                    <p className="text-sm font-medium text-slate-900">
                      {!profile ||
                      !("phone" in profile) ||
                      profile?.phone === null
                        ? "N/A"
                        : profile?.phone}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm text-slate-500 flex justify-start items-center gap-1">
                      <LuIdCard /> CIN
                    </p>
                    <p className="text-sm font-medium text-slate-900">
                      {!profile || !("cin" in profile) || profile?.cin === null
                        ? "N/A"
                        : profile?.cin}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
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
            {SETTINGLIST.map((setting, index) => (
              <SettingCard
                key={index}
                title={setting.title}
                description={setting.description}
                action={setting.action}
                color={setting.color}
                Icon={setting.Icon}
              />
            ))}
          </CardContent>
        </Card>
      </section>
    </>
  );
}
