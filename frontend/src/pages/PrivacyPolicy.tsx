import { useEffect } from "react";

const sections = [
  {
    title: "What we collect",
    items: [
      "Account info: name, email, hashed password, role, avatar.",
      "Appointments and health data: visit reasons, medical history, notes, prescriptions.",
      "Clinic info, staff chat messages, and security logs.",
    ],
  },
  {
    title: "How we use it",
    items: [
      "To sign you in and keep your account secure.",
      "To book and manage appointments and patient files.",
      "To let clinic staff work together and to fix bugs.",
    ],
  },
  {
    title: "Who can see it",
    items: [
      "Patients see their own data, and only they can edit their medical record.",
      "Doctors can read the medical record of patients who have an appointment with them. Cancelled or missed appointments give no access.",
      "Receptionists and clinic admins cannot open medical records. Platform administrators can read them.",
      "Staff only see data from their own clinic.",
      "We never sell your data or use it for ads.",
    ],
  },
  {
    title: "How we protect it",
    items: [
      "HTTPS everywhere, hashed passwords, optional two-factor login.",
      "Role checks on every request. Only essential cookies are used.",
    ],
  },
  {
    title: "Your rights",
    items: [
      "You can view, correct, or delete your data at any time.",
      "If you delete your account, we delete or anonymize your data.",
    ],
  },
];

export default function PrivacyPolicy() {
  useEffect(() => {
    document.title = "Privacy Policy | ClinicFlow";
  }, []);

  return (
    <main className="bg-[#f3f7fb] text-(--text-secondary-color)">
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 leading-7">
        <header className="space-y-2">
          <h1 className="text-4xl font-bold text-(--text-color)">
            Privacy <span className="text-(--primary-color)">Policy</span>
          </h1>
          <p className="text-sm">Last updated: 30 November 2026</p>
        </header>

        {sections.map(({ title, items }) => (
          <section key={title} className="space-y-2 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-(--text-color)">{title}</h2>
            <ul className="list-disc space-y-1 pl-6">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        ))}

      </div>
    </main>
  );
}
