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
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
// import { Input } from "@/components/UI/Inputs";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "@/context/useAuth";
import { LucideEdit } from "lucide-react";
import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import {
  LuIdCard,
  LuPhone,
  LuMail,
  LuUserRoundPen,
  LuArrowRightToLine,
} from "react-icons/lu";
import {
  RiEditLine,
  RiSaveLine,
  RiCloseLine,
  RiTeamLine,
  RiShieldLine,
  RiDeleteBinLine,
} from "react-icons/ri";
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
    Icon: RiTeamLine,
    color: "border-blue-200 bg-blue-50 text-[#1a6cfe]",
    action: () => {
      console.log("Navigating to Talk to Staff");
    },
  },
  {
    title: "Security",
    description: "Password, 2FA, sessions",
    Icon: RiShieldLine,
    color: "border-green-200 bg-green-50 text-green-600",
    action: () => {
      console.log("Navigating to Security");
    },
  },
  {
    title: "Delete Account",
    description: "Permanently remove all data and access",
    Icon: RiDeleteBinLine,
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
    <div className="p-3 sm:p-5 flex flex-col justify-between items-center gap-10">
        <div className="w-full">
            <h1 className="text-poppins text-3xl font-extrabold capitalize text-slate-900 sm:text-4xl">
              personal <span className="text-[#1a6cfe]">Settings</span>
            </h1>
            <p className="text-sm text-gray-500">
              Manage your personal account settings.
            </p>
        </div>

      {/* <Card className="w-full rounded-2xl border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-poppins text-3xl font-extrabold capitalize text-slate-900 sm:text-4xl">
            personal <span className="text-[#1a6cfe]">Settings</span>
          </CardTitle>
          <CardDescription>
            Manage your profile, and preferences.
          </CardDescription>
        </CardHeader>
      </Card> */}

      <Card className="w-full rounded-2xl border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-xl">
            My <span className="text-[#1a6cfe]">profile</span>
          </CardTitle>
          <CardDescription>Your personal account details</CardDescription>
          {!editingProfile && (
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
                    Choose a first name that represents you. It will be visible
                    to others.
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
                    Choose a last name that represents you. It will be visible
                    to others.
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
                    Choose a phone number that represents you. It will be
                    visible to others.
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
              <div className="flex items-center gap-4">
                <Avatar size="default" className="h-20 w-20 shrink-0">
                  <AvatarImage
                    src={`http://localhost:3000${profile?.photo_url}`}
                    alt="Profile picture"
                  />
                  <AvatarFallback>
                    {profile?.first_name[0] ?? ""} {profile?.last_name[0] ?? ""}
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
        </CardContent>
      </Card>

      <Card className="w-full rounded-2xl border-slate-200 shadow-sm">
        <CardHeader>
          <h2 className="text-lg font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-xl">
            Preferences <span className="text-[#1a6cfe]">& tools</span>
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Security, billing and team options
          </p>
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
    </div>
  );
}
