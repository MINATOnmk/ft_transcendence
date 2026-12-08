import { useEffect, useState, type ReactNode } from "react";
import { toast } from "react-toastify";
import api from "@/APIs/api";
import { medicalSettingsSchema, patientSettingsSchema } from "@/types/zodSchemas";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera } from "lucide-react";
import TwoFactorSettings from "@/components/custom-ui/TwoFactorSettings";
import { ModalResetPassword } from "@/components/custom-ui/dialogs/ChangePassModal";
import {
  ModalDeleteAccount,
  SettingCard,
  type SettingType,
} from "@/components/custom-ui/SettingCard";
import { LuKeyRound, LuTrash } from "react-icons/lu";

interface PatientForm {
  firstName: string;
  lastName: string;
  phone: string;
  cin: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  emergencyContactPhone: string;
}

interface MedicalForm {
  blood_type: string;
  allergies: string;
  medical_history: string;
  chronic_conditions: string;
  current_medications: string;
  emergency_medical_notes: string;
}

const EMPTY_PATIENT: PatientForm = {
  firstName: "",
  lastName: "",
  phone: "",
  cin: "",
  dateOfBirth: "",
  gender: "",
  address: "",
  emergencyContactPhone: "",
};

const EMPTY_MEDICAL: MedicalForm = {
  blood_type: "",
  allergies: "",
  medical_history: "",
  chronic_conditions: "",
  current_medications: "",
  emergency_medical_notes: "",
};

const BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

type Field<T> = {
  key: keyof T;
  label: string;
  type?: "text" | "date" | "select" | "textarea";
  options?: { value: string; label: string }[];
};

const PATIENT_FIELDS: Field<PatientForm>[] = [
  { key: "firstName", label: "First name" },
  { key: "lastName", label: "Last name" },
  { key: "phone", label: "Phone" },
  { key: "cin", label: "CIN" },
  { key: "dateOfBirth", label: "Date of birth", type: "date" },
  {
    key: "gender",
    label: "Gender",
    type: "select",
    options: [
      { value: "male", label: "Male" },
      { value: "female", label: "Female" },
    ],
  },
  { key: "address", label: "Address" },
  { key: "emergencyContactPhone", label: "Emergency contact phone" },
];

const MEDICAL_FIELDS: Field<MedicalForm>[] = [
  {
    key: "blood_type",
    label: "Blood type",
    type: "select",
    options: BLOOD_TYPES.map((b) => ({ value: b, label: b })),
  },
  { key: "allergies", label: "Allergies", type: "textarea" },
  { key: "chronic_conditions", label: "Chronic conditions", type: "textarea" },
  { key: "current_medications", label: "Current medications", type: "textarea" },
  { key: "medical_history", label: "Medical history", type: "textarea" },
  {
    key: "emergency_medical_notes",
    label: "Emergency medical notes",
    type: "textarea",
  },
];

const str = (v: unknown) => (typeof v === "string" ? v : "");

const toPatientForm = (p: Record<string, unknown>): PatientForm => ({
  firstName: str(p.firstName),
  lastName: str(p.lastName),
  phone: str(p.phone),
  cin: str(p.cin),
  dateOfBirth: str(p.dateOfBirth).slice(0, 10),
  gender: str(p.gender),
  address: str(p.address),
  emergencyContactPhone: str(p.emergencyContactPhone),
});

const toMedicalForm = (m: Record<string, unknown>): MedicalForm => ({
  blood_type: str(m.blood_type),
  allergies: str(m.allergies),
  medical_history: str(m.medical_history),
  chronic_conditions: str(m.chronic_conditions),
  current_medications: str(m.current_medications),
  emergency_medical_notes: str(m.emergency_medical_notes),
});

const errorMessage = (err: unknown, fallback: string) => {
  const msg = (err as { response?: { data?: { message?: unknown } } })
    ?.response?.data?.message;
  if (Array.isArray(msg)) return msg.join(", ");
  return typeof msg === "string" ? msg : fallback;
};

/* ---------- styles (same look as the search page) ---------- */
const card =
  "rounded-[18px] bg-white p-6 md:p-8";
const btn =
  "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";
const btnPrimary = "border-brand bg-brand text-white hover:opacity-90";
const btnGhost = "border-[#e3eaf6] bg-white text-brand hover:bg-blue-50";
const label = "text-xs font-bold text-ink-soft";
const control =
  "w-full rounded-xl border border-[#e3eaf6] bg-white px-3.5 py-2.5 text-[15px] font-medium text-ink outline-none focus:border-brand";

function displayValue<T>(field: Field<T>, value: string) {
  if (!value) return <span className="text-ink-muted">Not provided</span>;
  if (field.type === "select")
    return field.options?.find((o) => o.value === value)?.label ?? value;
  if (field.type === "date") return new Date(value).toLocaleDateString();
  return value;
}

function Section<T extends object>({
  title,
  subtitle,
  fields,
  values,
  editing,
  saving,
  saveLabel = "Save",
  canCancel = true,
  onChange,
  onEdit,
  onCancel,
  onSave,
}: {
  title: string;
  subtitle: ReactNode;
  fields: Field<T>[];
  values: T;
  editing: boolean;
  saving: boolean;
  saveLabel?: string;
  canCancel?: boolean;
  onChange: (key: keyof T, value: string) => void;
  onEdit: () => void;
  onCancel: () => void;
  onSave: () => void;
}) {
  return (
    <section className={` ${card} border-b border-[#e3eaf6] `}>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-ink">{title}</h2>
          <p className="mt-1 text-sm text-ink-soft">{subtitle}</p>
        </div>

        {editing ? (
          <div className="flex gap-2">
            {canCancel && (
              <button
                type="button"
                className={`${btn} ${btnGhost}`}
                disabled={saving}
                onClick={onCancel}
              >
                Cancel
              </button>
            )}
            <button
              type="button"
              className={`${btn} ${btnPrimary}`}
              disabled={saving}
              onClick={onSave}
            >
              {saving ? "Saving…" : saveLabel}
            </button>
          </div>
        ) : (
          <button
            type="button"
            className={`${btn} ${btnGhost}`}
            onClick={onEdit}
          >
            Edit
          </button>
        )}
      </div>

      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {fields.map((field) => {
          const key = field.key as string;
          const value = String(values[field.key] ?? "");
          const id = `field-${key}`;
          const wide = field.type === "textarea";

          return (
            <div
              key={key}
              className={`flex min-w-0 flex-col gap-1.5 ${wide ? "sm:col-span-2" : ""}`}
            >
              <label htmlFor={id} className={label}>
                {field.label}
              </label>

              {!editing ? (
                <p className="whitespace-pre-wrap text-[15px] font-medium text-ink">
                  {displayValue(field, value)}
                </p>
              ) : field.type === "select" ? (
                <select
                  id={id}
                  className={control}
                  value={value}
                  onChange={(e) => onChange(field.key, e.target.value)}
                >
                  <option value="">Select…</option>
                  {field.options?.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                  {value && !field.options?.some((o) => o.value === value) && (
                    <option value={value}>{value}</option>
                  )}
                </select>
              ) : field.type === "textarea" ? (
                <textarea
                  id={id}
                  rows={3}
                  className={control}
                  value={value}
                  onChange={(e) => onChange(field.key, e.target.value)}
                />
              ) : (
                <input
                  id={id}
                  type={field.type ?? "text"}
                  className={control}
                  value={value}
                  onChange={(e) => onChange(field.key, e.target.value)}
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function PatientSettings() {
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [hasMedical, setHasMedical] = useState(false);

  const [patient, setPatient] = useState<PatientForm>(EMPTY_PATIENT);
  const [medical, setMedical] = useState<MedicalForm>(EMPTY_MEDICAL);
  const [savedPatient, setSavedPatient] = useState<PatientForm>(EMPTY_PATIENT);
  const [savedMedical, setSavedMedical] = useState<MedicalForm>(EMPTY_MEDICAL);

  const [editPatient, setEditPatient] = useState(false);
  const [editMedical, setEditMedical] = useState(false);
  const [savingPatient, setSavingPatient] = useState(false);
  const [savingMedical, setSavingMedical] = useState(false);
  const [photoUrl, setPhotoUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [resetPasswordOpen, setResetPasswordOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const accountSettings: SettingType[] = [
    {
      title: "Change password",
      description: "Update your password to keep your account secure",
      Icon: LuKeyRound,
      color: "border-yellow-200 bg-yellow-50 text-yellow-600",
      action: () => setResetPasswordOpen(true),
    },
    {
      title: "Delete account",
      description: "Permanently remove all data and access",
      Icon: LuTrash,
      color: "border-red-200 bg-red-50 text-red-600",
      action: () => setDeleteOpen(true),
    },
  ];

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setStatus("loading");
      try {
        const res = await api.get('/patient/me', {
          signal: controller.signal,
        });
        const data = res.data;
        const pf = toPatientForm(data);
        setPhotoUrl(str(data.photo_url));
        setIs2FAEnabled(Boolean(data.twoFactorEnabled));
        setPatient(pf);
        setSavedPatient(pf);

        try {
          const res = await api.get('/patient-medical/me', {
            signal: controller.signal,
          });
          const mf = toMedicalForm(res.data);
          setMedical(mf);
          setSavedMedical(mf);
          setHasMedical(true);
        } catch (err) {
          const code = (err as { response?: { status?: number } })?.response
            ?.status;
          if (code !== 404) throw err;

          setEditMedical(true);
        }
        setStatus("ready");
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error("Failed to load patient settings:", err);
        setStatus("error");
      }
    }

    void load();
    return () => controller.abort();
  }, []);

  async function savePatient() {
    const body = Object.fromEntries(
      Object.entries(patient)
        .map(([k, v]) => [k, k === "cin" ? v.trim().toUpperCase() : v.trim()])
        .filter(([, v]) => v !== "")
    );
    // validate before sending (the backend checks the same rules)
    const check = patientSettingsSchema.safeParse({
      phone: "", emergencyContactPhone: "", cin: "", address: "", ...body,
    });
    if (!check.success) {
      toast.error(check.error.issues[0].message);
      return;
    }
    setSavingPatient(true);
    try {
      await api.patch('/patient/me', body);
      const res = await api.get('/patient/me');
      const pf = toPatientForm(res.data);
      setPatient(pf);
      setSavedPatient(pf);
      setEditPatient(false);
      toast.success("Personal information updated");
    } catch (err) {
      toast.error(errorMessage(err, "Update failed"));
    } finally {
      setSavingPatient(false);
    }
  }

  async function uploadAvatar(file?: File) {
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("picture", file);
      const res = await api.patch("/patient/me/avatar", formData);
      setPhotoUrl(str(res.data.photo_url));
      toast.success("Profile picture updated");
    } catch (err) {
      toast.error(errorMessage(err, "Upload failed"));
    } finally {
      setUploading(false);
    }
  }

  async function saveMedical() {
    const body = Object.fromEntries(
      Object.entries(medical).map(([k, v]) => [k, v.trim()]),
    );
    const check = medicalSettingsSchema.safeParse(body);
    if (!check.success) {
      toast.error(check.error.issues[0].message);
      return;
    }
    setSavingMedical(true);
    try {
      let res;
      if (hasMedical) {
        res = await api.patch('/patient-medical/me', body);
      } else {
        res = await api.post('/patient-medical/me', body);
        setHasMedical(true);
      }
      const mf = toMedicalForm(res.data);
      setMedical(mf);
      setSavedMedical(mf);
      setEditMedical(false);
      toast.success("Medical information saved");
    } catch (err) {
      toast.error(errorMessage(err, "Save failed"));
    } finally {
      setSavingMedical(false);
    }
  }

  const fullName = `${savedPatient.firstName} ${savedPatient.lastName}`.trim();

  return (
    <div className="relative min-h-screen flex-1 bg-[#fbfffe]">
      <section className="mt-12 px-6 pb-18 md:px-12">
          {status === "error" ? (
            <div className={card} role="alert">
              Could not load your profile. Please try again.
            </div>
          ) : status === "loading" ? (
            <div className={`${card} text-ink-soft`}>Loading…</div>
          ) : (
            <>
              <section className={`${card} flex flex-col gap-8 border border-[#eef2fa] `}>
                <div className="flex flex-wrap items-center gap-5 border-b border-[#e3eaf6] pb-8">
                  <div className="relative shrink-0">
                    <Avatar className="size-24 ring-4 ring-blue-100">
                      <AvatarImage
                        src={photoUrl}
                        alt="Profile picture"
                        className="object-cover"
                      />
                      <AvatarFallback className="bg-blue-100 text-2xl font-extrabold text-blue-700">
                        {`${savedPatient.firstName[0] ?? ""}${savedPatient.lastName[0] ?? ""}`.toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <label
                      title="Change picture"
                      aria-label="Change picture"
                      className={`absolute right-0 bottom-0 flex size-8 cursor-pointer items-center justify-center rounded-full bg-brand text-white shadow-sm transition hover:bg-brand/90 ${uploading ? "pointer-events-none opacity-50" : ""}`}
                    >
                      <Camera className="size-4" aria-hidden="true" />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={uploading}
                        onChange={(e) => {
                          void uploadAvatar(e.target.files?.[0]);
                          e.target.value = "";
                        }}
                      />
                    </label>
                  </div>

                  <div>
                    <p className="mb-3 text-3xl font-bold capitalize text-[#0b1437]">
                      {fullName}
                    </p>
                  </div>
                </div>

                <Section
                  title="Personal information"
                  subtitle="Your identity and contact details"
                  fields={PATIENT_FIELDS}
                  values={patient}
                  editing={editPatient}
                  saving={savingPatient}
                  onChange={(k, v) => setPatient((p) => ({ ...p, [k]: v }))}
                  onEdit={() => setEditPatient(true)}
                  onCancel={() => {
                    setPatient(savedPatient);
                    setEditPatient(false);
                  }}
                  onSave={savePatient}
                />

                <Section
                  title="Medical information"
                  subtitle={
                    hasMedical
                      ? "Shared with your doctors during your appointments"
                      : "You haven't added your medical information yet"
                  }
                  fields={MEDICAL_FIELDS}
                  values={medical}
                  editing={editMedical}
                  saving={savingMedical}
                  saveLabel={hasMedical ? "Save" : "Create"}
                  canCancel={hasMedical}
                  onChange={(k, v) => setMedical((m) => ({ ...m, [k]: v }))}
                  onEdit={() => setEditMedical(true)}
                  onCancel={() => {
                    setMedical(savedMedical);
                    setEditMedical(false);
                  }}
                  onSave={saveMedical}
                />
              </section>

              <section className={`${card} mt-6 border border-[#eef2fa]`}>
                <TwoFactorSettings
                  is2FAEnabled={is2FAEnabled}
                  setIs2FAEnabled={setIs2FAEnabled}
                />
              </section>

              <section className={`${card} mt-6 border border-[#eef2fa]`}>
                <h2 className="text-lg font-bold tracking-tight text-ink">
                  Account
                </h2>
                <p className="mb-4 text-sm text-ink-soft">
                  Password and account management
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {accountSettings.map((setting) => (
                    <SettingCard key={setting.title} {...setting} />
                  ))}
                </div>
                <ModalResetPassword
                  open={resetPasswordOpen}
                  onOpenChange={setResetPasswordOpen}
                />
                <ModalDeleteAccount
                  open={deleteOpen}
                  onOpenChange={setDeleteOpen}
                />
              </section>
            </>
          )}
        {/* </div> */}
      </section>
    </div>
  );
}
