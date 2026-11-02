import api from "@/APIs/api";
import { useAuth } from "@/context/useAuth";
import type { User } from "@/types/auth";
import { UserRole, type ClinicAdminType } from "@/types/UsersTypes";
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
} from "react-icons/ri";

const settingsList = [
  {
    id: "staff",
    label: "Talk to Staff",
    desc: "Message your team or send announcements",
    icon: RiTeamLine,
    color: "border-blue-200 bg-blue-50 text-[#1a6cff]",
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
  try {
    if (user.role === UserRole.CLINIC_ADMIN) {
      const res = await api.get(`/clinic-admin/user/${user.userId}`);
      return res.data;
    }
  } catch (err) {
    console.log(err);
  }
};

const labelClass =
  "mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500";
const inputClass =
  "w-full rounded-xl border border-[#D5DFF0] bg-white px-4 py-2 text-base text-[#172554] outline-none transition-colors placeholder:text-gray-400 focus:border-[#1A6CFE] focus:ring-2 focus:ring-[#1A6CFE]/10";

export default function Settings() {
  const { user } = useAuth();
  const [useradmin, setUserInfo] = useState<ClinicAdminType | null>(null);
  const [editingProfile, setEditingProfile] = useState(false);

  const [profileForm, setProfileForm] = useState({
    first_name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    getUserInfo(user).then((res) => {
      setUserInfo(res?.data ?? null);
    });
  }, [user]);

  const handleStartEdit = () => {
    setProfileForm({
      first_name: useradmin?.first_name ?? "",
      email: useradmin?.user?.email ?? "",
      phone: useradmin?.phone ?? "",
    });
    setEditingProfile(true);
  };

  const handleSaveProfile = () => {
    // TODO: call your update endpoint here, then update state on success.
    setUserInfo((prev) =>
      prev
        ? {
            ...prev,
            first_name: profileForm.first_name,
            phone: profileForm.phone,
            user: { ...prev.user, email: profileForm.email },
          }
        : prev,
    );
    setEditingProfile(false);
  };

  const profileFields = [
    { icon: <RiUserLine />, label: "First name", value: useradmin?.first_name },
    { icon: <RiMailLine />, label: "Email", value: useradmin?.user?.email },
    { icon: <RiPhoneLine />, label: "Phone", value: useradmin?.phone },
    { icon: <RiShieldLine />, label: "Role", value: useradmin?.user?.role },
  ];

  return (
    <div className="flex flex-col items-center justify-between gap-5 p-3 sm:p-5">
      <div className="flex w-full flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:flex-row lg:items-center">
        <div className="flex min-w-0 flex-col items-start justify-start gap-1.5 sm:gap-2">
          <h1 className="text-3xl font-bold capitalize leading-tight tracking-tight text-slate-900 sm:text-4xl">
            personal <span className="text-[#1a6cff]">Settings</span>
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
              My <span className="text-[#1a6cff]">profile</span>
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your personal account details
            </p>
          </div>

          {!editingProfile && (
            <button
              type="button"
              onClick={handleStartEdit}
              className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-[#1a6cff] transition-colors hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <RiEditLine /> Edit
            </button>
          )}
        </div>

        {editingProfile ? (
          <div className="w-full space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>First name</label>
                <input
                  value={profileForm.first_name}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      first_name: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, email: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Phone</label>
                <input
                  value={profileForm.phone}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, phone: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
              >
                <RiCloseLine /> Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveProfile}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#1a6cff] px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <RiSaveLine /> Save Changes
              </button>
            </div>
          </div>
        ) : (
          <div className="grid w-full grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {/* FIX: the old array had "first name" and "phone" twice (duplicate keys) and a
                mail icon on phone. Now each field appears once. */}
            {profileFields.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-[#1a6cff]">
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
            Preferences <span className="text-[#1a6cff]">& tools</span>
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