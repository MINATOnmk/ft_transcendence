import { Link } from "react-router-dom";
import { avatarTint, initialsOf } from "@/components/layouts/DoctorRow.utils";
import type { Doctor } from "@/types/doctor";

import { BookingDialog } from "@/components/custom-ui/BookingDialog";
export type DoctorProfileData = Doctor & {
  city?: string;
  photoUrl?: string;
  experienceYears?: string;
  nextAvailable?: string | null;
  about?: string;
  languages?: string[];
  education?: string[];
  services?: string[];
  phone?: string;
};

function Section({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={` transition hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(26,108,255,0.14)] shadow-[0_16px_44px_rgba(26,108,255,0.08)] rounded-3xl border border-[#e3eaf6] bg-white p-6 md:p-8 ${className}`}
    >
      <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-gray-800">
        {title}
      </h2>
      {children}
    </section>
  );
}

function DoctorProfile({ doctor }: { doctor: DoctorProfileData }) {
  const bookingPath = `/doctors/${doctor.id}?book=1`;
  const bookBtn =
    "inline-flex cursor-pointer shrink-0 items-center justify-center rounded-2xl bg-brand px-8 py-3.5 text-[15px] font-bold text-white transition hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

  return (
    <div className="mx-auto w-full max-w-275 px-6 py-8 md:px-12">
      {/* <Link
        to="/search"
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4.5 py-3 text-sm font-semibold text-brand transition hover:bg-brand-soft hover:-translate-y-0.2 hover:shadow-[0_14px_36px_rgba(26,108,255,0.14)]"
      >
        <span aria-hidden="true">←</span> Back to all doctors
      </Link> */}

      {/* Header card */}
      <header className="relative mt-6 flex flex-col gap-6 rounded-3xl border border-[#e3eaf6] bg-white p-6 shadow-[0_16px_44px_rgba(26,108,255,0.08)] md:flex-row md:items-center md:p-8 transition hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(26,108,255,0.14)]">
        {doctor.photoUrl ? (
          <img
            src={doctor.photoUrl}
            alt={doctor.name}
            className="h-30 w-30 flex-none rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className={`flex h-28 w-28 flex-none items-center justify-center rounded-full text-3xl font-extrabold ${avatarTint(doctor.id)}`}
          >
            {initialsOf(doctor.name)}
          </span>
        )}

        <div className="min-w-0 flex-1">
          <span
            title={doctor.isActive ? "Active" : "Inactive"}
            aria-label={doctor.isActive ? "Active" : "Inactive"}
            className={`absolute left-6 top-6 h-3 w-3 animate-pulse rounded-full md:left-8 md:top-8 ${
              doctor.isActive
                ? "bg-emerald-500 shadow-[0_0_10px_3px_rgba(16,185,129,0.55)]"
                : "bg-red-500 shadow-[0_0_10px_3px_rgba(239,68,68,0.55)]"
            }`}
          />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            Dr. {doctor.name}
          </h1>

          <div className="mt-3 flex flex-col items-start gap-2 text-sm">
            <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-brand">
              {doctor.speciality}
            </span>
            {doctor.phone && (
              <span className="rounded-full border-brand-line px-3 py-1 font-light text-ink-soft">
                Phone: {doctor.phone}
              </span>
            )}
          </div>

          {doctor.nextAvailable && (
            <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-ink-soft">
              <span
                className="h-2.5 w-2.5 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              Next available:{" "}
              <span className="text-ink">{doctor.nextAvailable}</span>
            </div>
          )}
        </div>
        <BookingDialog doctor={doctor} test={bookBtn}></BookingDialog>

        {/* <Link to={bookingPath} className={bookBtn}>
          Book appointment
        </Link> */}
      </header>

      <div className="mt-6 flex flex-col gap-6">
        <Section title={`About ${doctor.name}`}>
          <p className="max-w-3xl leading-relaxed text-ink-soft">
            {doctor.about ?? "This doctor has not added a description yet."}
          </p>
        </Section>

        {(doctor.languages?.length || doctor.education?.length) && (
          <div className=" flex flex-col gap-6">
            {doctor.languages?.length ? (
              <Section title="Languages spoken">
                <ul className="flex flex-wrap gap-2">
                  {doctor.languages.map((lang) => (
                    <li
                      key={lang}
                      className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-brand"
                    >
                      {lang}
                    </li>
                  ))}
                </ul>
              </Section>
            ) : null}

            {doctor.education?.length ? (
              <Section title="Education and qualifications">
                <ul className="flex flex-col gap-4">
                  {doctor.education.map((education) => (
                    <li
                      key={education}
                      className="border-l-4 border-l-sky-600 pl-4"
                    >
                      <div className="font-bold text-zinc-800">{education}</div>
                    </li>
                  ))}
                </ul>
              </Section>
            ) : null}
          </div>
        )}

        {doctor.services?.length ? (
          <Section title="Services and treatments">
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {doctor.services.map((s) => (
                <li
                  key={s}
                  className="flex items-center gap-3 rounded-2xl bg-[#f4f8ff] px-4 py-3 text-sm font-semibold text-ink"
                >
                  <span
                    className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand text-xs text-white"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        {/* Call to action */}
        <section className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-brand p-8 text-white md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">
              Ready to book?
            </h2>
            <p className="mt-1 text-white/80">
              Choose a day and time that suits you. It takes less than a minute.
            </p>
          </div>
          <Link
            to={bookingPath}
            className="inline-flex shrink-0 items-center justify-center rounded-2xl bg-white px-8 py-3.5 text-[15px] font-bold text-brand transition hover:bg-gray-200"
          >
            Book appointment
          </Link>
        </section>
      </div>
    </div>
  );
}

export default DoctorProfile;
