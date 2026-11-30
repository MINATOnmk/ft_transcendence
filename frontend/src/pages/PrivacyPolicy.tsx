import { useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// What we collect: one row per type of data.
const dataRows = [
  ["Account data", "Name, email, hashed password, role, avatar", "All users"],
  ["Sign-in data", "Google account ID and email, two-factor settings", "All users"],
  ["Appointment data", "Doctor, date and time, reason for visit, status", "Patients, doctors, reception"],
  ["Health data", "Age, medical history, allergies, medications, consultation notes, prescriptions", "Patients and their doctors"],
  ["Clinic data", "Clinic profile, opening hours, staff schedules", "Clinic admins and staff"],
  ["Messages and status", "Staff chat messages, pinned contacts, online status", "Clinic staff"],
  ["Technical data", "Session tokens, security logs, bug reports you send", "All users"],
];

export default function PrivacyPolicy() {
  useEffect(() => {
    document.title = "Privacy Policy | ClinicFlow";
  }, []);

  return (
    <main className="bg-[#f3f7fb] text-(--text-secondary-color)">
      <header className="mx-auto max-w-3xl space-y-4 px-4 pb-8 pt-14">
        <span className="inline-block rounded-full bg-(--secondary-color) px-3 py-1 text-xs font-semibold text-(--primary-color)">
          Legal
        </span>
        <h1 className="text-4xl font-bold text-(--text-color)">
          Privacy <span className="text-(--primary-color)">Policy</span>
        </h1>
        <p>How ClinicFlow collects, uses, and protects your data.</p>
        <p className="text-sm">Last updated: 30 November 2026</p>
      </header>

      <div className="mx-auto max-w-3xl space-y-6 px-4 pb-6 leading-7">
        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            Who we <span className="text-(--primary-color)">are</span>
          </h2>
          <p>
            ClinicFlow is a clinic management and appointment booking platform, built as a student
            project. This policy explains what personal data we collect, why, who can see it, and
            what choices you have. Questions? Write to{" "}
            <a href="mailto:contact@clinicflow.example" className="text-(--primary-color) underline">
              contact@clinicflow.example
            </a>
            .
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            What data we <span className="text-(--primary-color)">collect</span>
          </h2>
          <Table>
            <TableHeader>
              <TableRow className="bg-(--secondary-color) hover:bg-(--secondary-color)">
                <TableHead className="text-(--text-color)">Type</TableHead>
                <TableHead className="text-(--text-color)">Examples</TableHead>
                <TableHead className="text-(--text-color)">Applies to</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dataRows.map(([type, examples, who]) => (
                <TableRow key={type}>
                  <TableCell className="font-medium text-(--text-color)">{type}</TableCell>
                  <TableCell className="whitespace-normal">{examples}</TableCell>
                  <TableCell className="whitespace-normal">{who}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <p>
            Health data is sensitive. We collect it only so doctors can treat patients and clinics
            can run their appointments.
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            Why we use your <span className="text-(--primary-color)">data</span>
          </h2>
          <ul className="list-disc space-y-1 pl-6">
            <li>To create your account and sign you in securely.</li>
            <li>To let patients find doctors, book appointments, and see their history.</li>
            <li>To let clinic staff check patients in and manage appointments and files.</li>
            <li>To let staff of the same clinic talk to each other.</li>
            <li>To protect the platform and fix bugs.</li>
          </ul>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            Who can see your <span className="text-(--primary-color)">data</span>
          </h2>
          <ul className="list-disc space-y-1 pl-6">
            <li><strong>Patients</strong> see their own account, appointments, and history.</li>
            <li><strong>Doctors</strong> see the files of patients who booked with them.</li>
            <li><strong>Reception staff</strong> see the patient details needed to manage appointments in their clinic.</li>
            <li><strong>Clinic admins</strong> see the information of staff in their clinic.</li>
            <li><strong>Super Users</strong> (the ClinicFlow team) see accounts and bug reports to manage the platform.</li>
          </ul>
          <p>
            Staff of one clinic cannot see the data of another clinic. We do not sell your data or
            use it for advertising.
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            Third-party <span className="text-(--primary-color)">services</span>
          </h2>
          <p>
            If you choose &quot;Sign in with Google&quot;, Google shares your name, email, and
            account ID with us. Google handles its data under its own privacy policy. We do not
            share your health data with Google or anyone else.
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            How we protect your <span className="text-(--primary-color)">data</span>
          </h2>
          <ul className="list-disc space-y-1 pl-6">
            <li>All connections use HTTPS.</li>
            <li>Passwords are salted and hashed, never stored in plain text.</li>
            <li>You can turn on two-factor authentication.</li>
            <li>The server checks your role on every request.</li>
            <li>Secrets are kept outside the source code.</li>
          </ul>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            Cookies and local <span className="text-(--primary-color)">storage</span>
          </h2>
          <p>
            We only use what is needed to keep you signed in and remember basic settings. We do not
            use advertising or tracking cookies.
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            How long we keep <span className="text-(--primary-color)">data</span>
          </h2>
          <p>
            We keep your data while your account is active. If you delete your account, we delete
            or anonymize your personal data, unless a clinic must keep a medical record by law.
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            Your <span className="text-(--primary-color)">rights</span>
          </h2>
          <p>You can ask us to:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Show you the personal data we hold about you.</li>
            <li>Correct wrong data (you can also edit your profile in the app).</li>
            <li>Delete your account and personal data.</li>
          </ul>
          <p>
            Write to{" "}
            <a href="mailto:contact@clinicflow.example" className="text-(--primary-color) underline">
              contact@clinicflow.example
            </a>
            . This policy follows the laws of Morocco.
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            <span className="text-(--primary-color)">Children</span>
          </h2>
          <p>
            ClinicFlow is meant for adults. A parent or guardian should manage the account and
            appointments of a child.
          </p>
        </section>

        <section className="space-y-3 rounded-xl border border-(--secondary-color) bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-(--text-color)">
            Changes to this <span className="text-(--primary-color)">policy</span>
          </h2>
          <p>
            If we change this policy, we will update the date at the top. For important changes, we
            will also tell you in the app.
          </p>
        </section>
      </div>

      <div className="mx-auto max-w-3xl px-4 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-(--primary-color) px-6 py-4 text-white">
          <p className="text-sm font-semibold">Questions about your data?</p>
          <a
            href="mailto:contact@clinicflow.example"
            className="rounded-full bg-white/20 px-4 py-1.5 text-xs font-semibold"
          >
            Contact us
          </a>
        </div>
      </div>
    </main>
  );
}