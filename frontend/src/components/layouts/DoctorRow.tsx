
import { Link } from "react-router-dom";
import type { Doctor } from "@/types/doctor";
import {
  avatarTint,
  // formatNextSlot,
  initialsOf,
} from "./DoctorRow.utils";

export function DoctorRow({
  doctor,
  profilePathPrefix = "/doctors",
}: {
  doctor: Doctor;
  profilePathPrefix?: string;
}) {
  const profile = `${profilePathPrefix}/${doctor.id}`;

  return (
    <article className="flex w-full flex-wrap items-center gap-x-7 gap-y-4 rounded-[18px] border border-[#e3eaf6] bg-white px-5.5 py-10 shadow-[0_6px_22px_rgba(26,108,255,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(26,108,255,0.14)]">

      {/* Doctor information */}
      <div className="flex min-w-0 flex-[1.3_1_260px] items-center gap-3.5">
        {doctor.photoUrl ? (
          <img
            src={doctor.photoUrl}
            alt={doctor.name}
            className="h-24 w-24 flex-none rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className={`flex h-28 w-28 flex-none items-center justify-center rounded-full text-3xl font-extrabold ${avatarTint(doctor.id)}`}
          >
            {initialsOf(doctor.name)}
          </span>
        )}

        <div className="min-w-0">
          <Link to={profile} className="m-0 text-lg font-bold tracking-tight">
            Dr. {doctor.name}
          </Link>

          <div className="mt-2 bg-blue-50 rounded-full py-2 px-4  text-sm font-semibold text-brand w-max">
            {doctor.speciality}
          </div>
        </div>
      </div>

      {/* Clinic city */}
      <div className="flex min-w-0 flex-[1_1_140px] items-center gap-2.5 text-sm text-ink-soft">
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#6b7794"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>

        <span>{doctor.city || "City unavailable"}</span>
      </div>

      {/* Next available appointment */}
      {/* {doctor.nextAvailable && (
        <div className="flex min-w-0 flex-[1.2_1_200px] items-center gap-2.5 text-sm text-ink-soft">
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6b7794"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="16" rx="3" />
            <path d="M8 3v4M16 3v4M3 10h18" />
          </svg>

          <span>
            Next available:{" "}
            <strong className="text-[#1b7a43]">
              {formatNextSlot(doctor.nextAvailable)}
            </strong>
          </span>
        </div>
      )} */}

      {/* Actions */}
      <div className="flex flex-none gap-2.5">
        <Link
          to={``}
          className="rounded-xl bg-brand px-4.5 py-3 text-center text-sm font-bold text-white hover:bg-brand/90"
        >
          Book appointment
        </Link>

        <Link
          to={profile}
          className="rounded-xl border border-slate-200 bg-white px-4.5 py-3 text-sm font-semibold text-brand hover:bg-gray-100"
        >
          Profile
        </Link>
      </div>
    </article>
  );
}
