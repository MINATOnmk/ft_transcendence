import api from "@/APIs/api";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
// import { Input } from "@/components/UI/Inputs";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "@/context/useAuth";
import type { User } from "@/types/auth";
import { UserRole, type ClinicAdminType } from "@/types/UsersTypes";
import { useEffect, useState } from "react";
import { LuIdCard, LuPhone, LuMail, LuUserRoundPen } from "react-icons/lu";
import {
  RiEditLine,
  RiSaveLine,
  RiCloseLine,
  RiTeamLine,
  RiShieldLine,
  RiFileListLine,
  RiDeleteBinLine,
  RiArrowRightLine,
} from "react-icons/ri";
import { toast } from "react-toastify";

const settingsList = [
  {
    id: "staff",
    label: "Talk to Staff",
    desc: "Message your team or send announcements",
    icon: RiTeamLine,
    color: "border-blue-200 bg-blue-50 text-[#1a6cfe]",
  },
  {
    id: "security",
    label: "Security",
    desc: "Password, 2FA, sessions",
    icon: RiShieldLine,
    color: "border-rose-200 bg-rose-50 text-rose-600",
  },
  {
    id: "billing",
    label: "Billing & Plan",
    desc: "Pro Plan · Renews Oct 12",
    icon: RiFileListLine,
    color: "border-violet-200 bg-violet-50 text-violet-600",
  },
  {
    id: "delete",
    label: "Delete Account",
    desc: "Permanently remove all data and access",
    icon: RiDeleteBinLine,
    color: "border-red-200 bg-red-50 text-red-600",
  },
];

export default function Settings() {
  const { user, setUser, setProfile, profile } = useAuth();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cin, setCin] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);

  const [editingProfile, setEditingProfile] = useState(false);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {}, [user]);

  const handleStartEdit = () => {
    setError("");
    setFirstName(profile?.first_name ?? "");
    setLastName(profile?.last_name ?? "");
    setEmail(profile?.user?.email ?? "");
    setPhone(profile?.phone ?? "");
    setCin(profile?.cin ?? "");
    setEditingProfile(true);
  };

  const handleCancel = () => {
    setEditingProfile(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("Submitting profile update with data:", {
      firstName,
      lastName,
      email,
      phone,
      cin,
      photo,
    });

    if (!profile) {
      console.error("No profile data available for update.");
      setError("No profile data available for update.");
      return;
    }

    const profileformData = new FormData();
    const userFormData = new FormData();

    profileformData.append("first_name", firstName);
    profileformData.append("last_name", lastName);
    profileformData.append("phone", phone);
    profileformData.append("cin", cin);
    if (photo) {
      profileformData.append("picture", photo);
    }

    userFormData.append("email", email);
    setSaving(true);
    setError("");

    try {
      const resProfile = await api
        .patch(`/clinic-admin/${profile?.id}`, profileformData)
        .then((res) => res.data)
        .catch((err) => {
          if (
            err &&
            err.response &&
            err.response.status >= 400 &&
            err.response.status < 500
          ) {
            toast.error("Invalid input. Please check your data.");
            setError("Invalid input. Please check your data.");
            console.error("Client error:", err.response?.data ?? err);
            setSaving(false);
            return null;
          }
          throw err;
        });

        if (!resProfile) {
          console.error("Profile update failed.");
          setError("Profile update failed.");
          setSaving(false);
          return;
        }

      //   const resUser = await api
      //     .patch(`/user/${profile?.user_id}`, userFormData)
      //     .then((res) => res.data)
      //     .catch((err) => {
      //       if (
      //         err &&
      //         err.response &&
      //         err.response.status >= 400 &&
      //         err.response.status < 500
      //       ) {
      //         toast.error("Invalid input. Please check your data.");
      //         setError("Invalid input. Please check your data.");
      //         console.error("Client error:", err.response?.data ?? err);
      //         setSaving(false);
      //         return null;
      //       }
      //       throw err;
      //     });

      console.log("Profile updated successfully:", resProfile);

      setProfile(resProfile?.data);
      //   setUser(resUser?.data);

      setEditingProfile(false);
      setSaving(false);
    } catch (error) {
      toast.error("An error occurred while updating your profile.");
      setError("An error occurred while updating your profile.");
      setSaving(false);
      console.error("Error updating profile:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-between gap-5 p-3 sm:p-5">
      <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:flex-row lg:items-center">
        <div className="flex min-w-0 flex-col items-start justify-start gap-1.5 sm:gap-2">
          <h1 className="text-3xl font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-4xl">
            personal <span className="text-[#1a6cfe]">Settings</span>
          </h1>
          <p className="max-w-md text-sm text-slate-500 sm:text-base">
            Manage your profile, and preferences.
          </p>
        </div>
      </div>

      <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-xl">
              My <span className="text-[#1a6cfe]">profile</span>
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your personal account details
            </p>
          </div>

          {!editingProfile && (
            <Button
              about="Edit profile"
              variant={"outline"}
              type="button"
              onClick={handleStartEdit}
              disabled={!profile}
              //   className="cursor-pointer border border-blue-200 bg-blue-50 text-[#1a6cfe] "
            >
              <RiEditLine /> Edit
            </Button>
          )}
        </div>

        {editingProfile && profile ? (
          <form onSubmit={handleSubmit} className="w-full space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="first-name">First Name</FieldLabel>
                <Input
                  id="first-name"
                  type="text"
                  placeholder="Enter your first name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                <FieldDescription>
                  Choose a first name that represents you. It will be visible to
                  others.
                </FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="last-name">last Name</FieldLabel>
                <Input
                  id="last-name"
                  type="text"
                  placeholder="Enter your last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
                <FieldDescription>
                  Choose a last name that represents you. It will be visible to
                  others.
                </FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="email">email</FieldLabel>
                <Input
                  id="email"
                  type="text"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <FieldDescription>
                  Choose an email that represents you. It will be visible to
                  others.
                </FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="phone">Phone</FieldLabel>
                <Input
                  id="phone"
                  type="text"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <FieldDescription>
                  Choose a phone number that represents you. It will be visible
                  to others.
                </FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="cin">CIN</FieldLabel>
                <Input
                  id="cin"
                  type="text"
                  placeholder="Enter your CIN"
                  value={cin}
                  onChange={(e) => setCin(e.target.value)}
                />
                <FieldDescription>
                  Choose a CIN that represents you. It will be visible to
                  others.
                </FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="photo">Photo</FieldLabel>
                <Input
                  id="photo"
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files && e.target.files.length > 0) {
                      setPhoto(e.target.files[0]);
                    }
                  }}
                />
                <FieldDescription>
                  Upload a photo that represents you. It will be visible to
                  others.
                </FieldDescription>
              </Field>
            </div>

            {error && (
              <p className="text-sm font-medium text-red-600">{error}</p>
            )}

            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RiCloseLine /> Cancel
              </Button>
              <Button
                type="submit"
                disabled={saving}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#1a6cfe] px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? (
                  <>
                    <Spinner className="mr-2 h-4 w-4" /> saving...
                  </>
                ) : (
                  <>
                    <RiSaveLine className="mr-2 h-4 w-4" /> save changes
                  </>
                )}
              </Button>
            </div>
          </form>
        ) : (
          <div className="flex w-full flex-col gap-6">
            {/* Header: avatar + name + role, always on one row */}
            <div className="flex items-center gap-4">
              <Avatar size="lg" className="h-20 w-20 shrink-0">
                <AvatarImage
                  src={`http://localhost:3000${profile?.photo_url}`}
                  alt="Profile picture"
                />
                <AvatarFallback>
                  {profile?.first_name[0] ?? ""} {profile?.last_name[0] ?? ""}
                </AvatarFallback>
              </Avatar>

              <div className="flex min-w-0 flex-col items-start gap-1.5">
                {/* text-base instead of text-sm so the name reads as the title */}
                <p className="max-w-full truncate text-base font-bold text-slate-900">
                  {profile?.first_name} {profile?.last_name}
                </p>
                <Badge variant="secondary">{user?.role ?? "N/A"}</Badge>
              </div>
            </div>

            {/* Details: one cell per field, label stacked above value */}
            <div className="grid w-full grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-3">
              <div className="min-w-0 sm:col-span-3">
                <p className="text-sm text-slate-500 flex justify-start items-center gap-1">
                  <LuUserRoundPen /> Bio
                </p>
                <p className="text-sm font-medium text-slate-900">
                  {profile?.bio ?? "N/A"}
                </p>
              </div>

              <div className="min-w-0">
                <p className="text-sm text-slate-500 flex justify-start items-center gap-1">
                  <LuMail /> Email
                </p>
                <p className="break-all text-sm font-medium text-slate-900">
                  {user?.email ?? "N/A"}
                </p>
              </div>

              <div className="min-w-0">
                <p className="text-sm text-slate-500 flex justify-start items-center gap-1">
                  <LuPhone /> Phone
                </p>
                <p className="text-sm font-medium text-slate-900">
                  {profile?.phone ?? "N/A"}
                </p>
              </div>

              <div className="min-w-0">
                <p className="text-sm text-slate-500 flex justify-start items-center gap-1">
                  <LuIdCard /> CIN
                </p>
                <p className="text-sm font-medium text-slate-900">
                  {profile?.cin ?? "N/A"}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* PREFERENCES & TOOLS: now a card with the same header pattern as the others */}
      <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div>
          <h2 className="text-lg font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-xl">
            Preferences <span className="text-[#1a6cfe]">& tools</span>
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Security, billing and team options
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {settingsList.map((setting) => (
            <button
              key={setting.id}
              type="button"
              onClick={() => console.log(`Navigate to ${setting.id}`)}
              className="group flex cursor-pointer items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border ${setting.color}`}
              >
                <setting.icon className="text-lg" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">
                    {setting.label}
                  </span>
                  <RiArrowRightLine className="text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-slate-500" />
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {setting.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
