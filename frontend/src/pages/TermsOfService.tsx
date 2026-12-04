import { useEffect } from "react";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "The service",
    items: [
      "ClinicFlow helps patients book appointments and clinics manage staff and patient files.",
      "It does not give medical advice and is not for emergencies.",
    ],
  },
  {
    title: "Your account",
    items: [
      "Give correct information and keep your password and 2FA codes private.",
      "Do not share your account, and use only the access your role gives you.",
    ],
  },
  {
    title: "Acceptable use",
    items: [
      "Do not access data that is not yours or try to break the app's security.",
      "Do not send illegal, abusive, or spam content.",
    ],
  },
  {
    title: "Appointments",
    items: [
      "Come on time or cancel in advance.",
      "Clinics may change or cancel an appointment if needed.",
    ],
  },
  {
    title: "Our responsibility",
    items: [
      "ClinicFlow is provided \"as is\" and may not always be available.",
      "Doctors and clinics are responsible for the care they give.",
      "We may suspend accounts that break these terms.",
    ],
  },
];

export default function TermsOfService() {
  useEffect(() => {
    document.title = "Terms of Service | ClinicFlow";
  }, []);

  return (
    <main className="bg-[#f3f7fb] text-(--text-secondary-color)">
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 leading-7">
        <header className="space-y-2">
          <h1 className="text-4xl font-bold text-(--text-color)">
            Terms of <span className="text-(--primary-color)">Service</span>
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

        <p className="text-sm">
          By using ClinicFlow you accept these terms and our{" "}
          <Link to="/privacy-policy" className="text-(--primary-color) underline">Privacy Policy</Link>.
        </p>
      </div>
    </main>
  );
}
