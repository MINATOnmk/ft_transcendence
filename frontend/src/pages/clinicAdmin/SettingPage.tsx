import api from "@/APIs/api";
import { useAuth } from "@/context/useAuth";
import type { User } from "@/types/auth";
import {
  UserRole,
  type ClinicAdminType,
} from "@/types/UsersTypes";
import { useEffect, useState } from "react";
import {
  RiUserLine,
  RiMailLine,
  RiPhoneLine,
  RiEditLine,
  RiSaveLine,
  RiCloseLine,
  RiTeamLine,
  RiShieldLine,
  RiFileListLine,
  RiDeleteBinLine,
  RiArrowRightLine,
  RiIdCardLine,
  RiImageLine,
  RiCheckboxCircleLine,
} from "react-icons/ri";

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

const getUserInfo = async (user: User | null) => {
  if (!user) return;

  const id = user.id ?? user.userId;
  try {
    if (user.role === UserRole.CLINIC_ADMIN) {
      const res = await api.get(`/clinic-admin/user/${id}`);
      return res;
    }
  } catch (err) {
    console.error("Error fetching user info:", err);
  }
};

const labelClass =
  "mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500";
const inputClass =
  "w-full rounded-xl border border-[#D5DFF0] bg-white px-4 py-2 text-base text-[#172554] outline-none transition-colors placeholder:text-gray-400 focus:border-[#1A6CFE] focus:ring-2 focus:ring-[#1A6CFE]/10";

export default function Settings() {
  const { user }: { user: User | null } = useAuth();

  const [clinicInfo, setClinicInfo] = useState<ClinicAdminType | null>(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [clinicForm, setClinicForm] = useState<ClinicAdminType | null>(null);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getUserInfo(user).then((res) => {
      setClinicInfo(res?.data);
    });
  }, [user]);

  const handleStartEdit = () => {
    if (!clinicInfo) return;
    setClinicForm({ ...clinicInfo, user: { ...clinicInfo.user } });
    setError("");
    setEditingProfile(true);
  };

  const handleChange = (
    field:
      "first_name" | "last_name" | "photo_url" | "phone" | "cin" | "status",
    value: string,
  ) => {
    if (!clinicForm) return;
    setClinicForm({ ...clinicForm, [field]: value });
  };

  const handleEmailChange = (value: string) => {
    if (!clinicForm) return;
    setClinicForm({
      ...clinicForm,
      user: { ...clinicForm.user, email: value },
    });
  };

  const handleCancel = () => {
    setClinicForm(null);
    setEditingProfile(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!clinicForm || !user) return;

    // try {
    //   setSaving(true);
    //   setError("");
    //   const res = await api.put(
    //     `/clinic-admin/user/${user.userId}`,
    //     clinicForm,
    //   );
    //   setClinicInfo(res.data?.data ?? clinicForm);
    //   setEditingProfile(false);
    // } catch (err) {
    // //   console.log(err);
    // //   setError("Could not save your changes. Please try again.");
    // // } finally {
      setSaving(false);
    // }
  };

  const previewFields = [
    {
      icon: <RiUserLine />,
      label: "First name",
      value: clinicInfo?.first_name,
    },
    { icon: <RiUserLine />, label: "Last name", value: clinicInfo?.last_name },
    { icon: <RiMailLine />, label: "Email", value: clinicInfo?.user?.email },
    { icon: <RiPhoneLine />, label: "Phone", value: clinicInfo?.phone },
    { icon: <RiIdCardLine />, label: "CIN", value: clinicInfo?.cin },
    {
      icon: <RiCheckboxCircleLine />,
      label: "Status",
      value: clinicInfo?.status,
    },
    { icon: <RiShieldLine />, label: "Role", value: clinicInfo?.user?.role },
    { icon: <RiImageLine />, label: "Photo URL", value: clinicInfo?.photo_url },
  ];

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
            <button
              type="button"
              onClick={handleStartEdit}
              disabled={!clinicInfo}
              className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-[#1a6cfe] transition-colors hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RiEditLine /> Edit
            </button>
          )}
        </div>

        {editingProfile && clinicForm ? (
          <form onSubmit={handleSubmit} className="w-full space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>First name</label>
                <input
                  value={clinicForm.first_name}
                  onChange={(e) => handleChange("first_name", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Last name</label>
                <input
                  value={clinicForm.last_name}
                  onChange={(e) => handleChange("last_name", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input
                  type="email"
                  value={clinicForm.user?.email ?? ""}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Phone</label>
                <input
                  type="tel"
                  value={clinicForm.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>CIN</label>
                <input
                  value={clinicForm.cin}
                  onChange={(e) => handleChange("cin", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Photo URL</label>
                <input
                  type="url"
                  value={clinicForm.photo_url}
                  onChange={(e) => handleChange("photo_url", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Shown only when the API call failed */}
            {error && (
              <p className="text-sm font-medium text-red-600">{error}</p>
            )}

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RiCloseLine /> Cancel
              </button>
              {/* type="submit" triggers the form's onSubmit (handleSubmit) */}
              <button
                type="submit"
                disabled={saving}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#1a6cfe] px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RiSaveLine /> {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        ) : (
          <div className="grid w-full grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {previewFields.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-[#1a6cfe]">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {item.label}
                  </p>
                  <p className="truncate text-sm font-bold text-slate-900">
                    {item.value || "—"}
                  </p>
                </div>
              </div>
            ))}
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
