import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function TermsOfService() {
  useEffect(() => {
    document.title = "Terms of Service | ClinicFlow";
  }, []);

  return (
    <main className="bg-[#f3f7fb] text-(--text-secondary-color)">
      <header className="mx-auto max-w-3xl space-y-4 px-4 pb-8 pt-14">
        <h1 className="text-4xl font-bold text-(--text-color)">
          Terms of <span className="text-(--primary-color)">Service</span>
        </h1>
        <p>The simple rules for using ClinicFlow.</p>
        <p className="text-sm">Last updated: 30 November 2026</p>
      </header>

      <div className="mx-auto max-w-3xl space-y-6 px-4 pb-6 leading-7">
        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            Accepting these <span className="text-(--primary-color)">terms</span>
          </h2>
          <p>
            By creating an account or using ClinicFlow, you agree to these terms. If you do not
            agree, please do not use the app. Our{" "}
            <Link to="/privacy-policy" className="text-(--primary-color) underline">
              Privacy Policy
            </Link>{" "}
            explains how we handle your data.
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            What the service <span className="text-(--primary-color)">does</span>
          </h2>
          <ul className="list-disc space-y-1 pl-6">
            <li>Patients search for doctors, book appointments, and view their history.</li>
            <li>Clinic admins create a clinic, add staff, and set working hours.</li>
            <li>Reception staff check patients in and update appointment status.</li>
            <li>Doctors open patient files, write notes, and update prescriptions.</li>
            <li>Staff of the same clinic message each other.</li>
          </ul>
          <p>
            ClinicFlow is a management tool. It does not give medical advice and it is not for
            emergencies. In an emergency, call your local emergency number.
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            Your <span className="text-(--primary-color)">account</span>
          </h2>
          <ul className="list-disc space-y-1 pl-6">
            <li>Give correct information and keep it up to date.</li>
            <li>Keep your password and two-factor codes private.</li>
            <li>Tell us right away if someone used your account without permission.</li>
            <li>Do not share your account with other people.</li>
          </ul>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            Roles and <span className="text-(--primary-color)">responsibilities</span>
          </h2>
          <p>
            Your role (patient, doctor, receptionist, clinic admin, or Super User) decides what you
            can see and do. Use only the access your role gives you.
          </p>
          <ul className="list-disc space-y-1 pl-6">
            <li><strong>Clinic admins</strong> are responsible for the staff they add and the hours they set.</li>
            <li><strong>Doctors and reception staff</strong> must keep patient information confidential.</li>
            <li><strong>Patients</strong> should come on time or cancel in advance, so others can use the slot.</li>
          </ul>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            Acceptable <span className="text-(--primary-color)">use</span>
          </h2>
          <p>You must not:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Try to access accounts, clinics, or data that are not yours.</li>
            <li>Send illegal, abusive, or misleading content.</li>
            <li>Use staff chat for harassment or spam.</li>
            <li>Try to break, overload, or bypass the security of the app.</li>
          </ul>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            <span className="text-(--primary-color)">Appointments</span>
          </h2>
          <p>
            A booking confirmation shows the time slot you chose. A clinic may need to change or
            cancel an appointment, for example if a doctor is unavailable. The app will then update
            the appointment status.
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            Suspending or closing <span className="text-(--primary-color)">accounts</span>
          </h2>
          <p>
            We may suspend or delete an account that breaks these terms or puts other users at
            risk. You can ask us to delete your account at any time by writing to{" "}
            <a href="mailto:contact@clinicflow.example" className="text-(--primary-color) underline">
              contact@clinicflow.example
            </a>
            .
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            <span className="text-(--primary-color)">Availability</span>
          </h2>
          <p>
            We try to keep ClinicFlow running, but we cannot promise it will always be available or
            free of errors. We may change features over time.
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            Limits of <span className="text-(--primary-color)">liability</span>
          </h2>
          <p>
            ClinicFlow is provided &quot;as is&quot;. As far as the law allows, the ClinicFlow team
            is not responsible for medical decisions, missed appointments, or losses from using the
            app. Doctors and clinics are responsible for the care they give.
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            Changes to these <span className="text-(--primary-color)">terms</span>
          </h2>
          <p>
            We may update these terms. The date at the top shows the latest version. If you keep
            using the app after a change, you accept the new terms.
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            Governing law and <span className="text-(--primary-color)">contact</span>
          </h2>
          <p>
            These terms follow the laws of Morocco. Questions? Write to{" "}
            <a href="mailto:contact@clinicflow.example" className="text-(--primary-color) underline">
              contact@clinicflow.example
            </a>
            .
          </p>
        </section>
      </div>

      <div className="mx-auto max-w-3xl px-4 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-(--primary-color) px-6 py-4 text-white">
          <p className="text-sm font-semibold">Want to know how we protect your data?</p>
          <Link to="/privacy" className="rounded-full bg-white/20 px-4 py-1.5 text-xs font-semibold">
            Read the Privacy Policy
          </Link>
        </div>
      </div>
    </main>
  );
}