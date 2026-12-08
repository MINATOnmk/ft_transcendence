import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  BookingStatus,
  cancelBooking,
  getPatientBookings,
  type Booking,
} from "@/APIs/bookingApi";
import { DoctorAvatar } from "@/components/custom-ui/DoctorAvatar";
import { ResultDialog } from "@/components/custom-ui/dialogs/ResultDialog";
import { useAuth } from "@/context/useAuth";

const DOCTOR_PATH = "/dashboard/patient/doctors";

type Filter = "ALL" | BookingStatus;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: BookingStatus.PENDING, label: "Pending" },
  { value: BookingStatus.CHECKED_IN, label: "Checked in" },
  { value: BookingStatus.COMPLETED, label: "Completed" },
  { value: BookingStatus.NO_SHOW, label: "No show" },
  { value: BookingStatus.CANCELLED, label: "Cancelled" },
];

const STATUS_STYLE: Record<BookingStatus, { label: string; className: string }> = {
  PENDING: { label: "Pending", className: "bg-amber-50 text-amber-700" },
  CHECKED_IN: { label: "Checked in", className: "bg-blue-50 text-brand" },
  COMPLETED: { label: "Completed", className: "bg-green-50 text-green-700" },
  NO_SHOW: { label: "No show", className: "bg-slate-100 text-slate-600" },
  CANCELLED: { label: "Cancelled", className: "bg-red-50 text-red-600" },
};

const tab =
  "inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition";
const tabIdle = "text-ink-soft hover:bg-blue-50 hover:text-brand";
const tabActive = "bg-brand text-white";

const btn =
  "rounded-xl px-4.5 py-3 text-center text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";

function startOf(b: Booking): Date {
  return new Date(`${b.slot.date}T${b.slot.start_time ?? "00:00"}`);
}

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
});

function isFilter(v: string | null): v is Filter {
  return FILTERS.some((f) => f.value === v);
}

function AppointmentRow({
  booking,
  now,
  onCancelled,
}: {
  booking: Booking;
  now: number;
  onCancelled: (id: string) => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const { slot } = booking;
  const doctor = slot.doctor;
  const doctorName = doctor
    ? `${doctor.first_name} ${doctor.last_name}`.trim()
    : "Doctor";
  const status = STATUS_STYLE[booking.status] ?? STATUS_STYLE.PENDING;
  const canCancel =
    booking.status === BookingStatus.PENDING && startOf(booking).getTime() > now;

  async function handleCancel() {
    setBusy(true);
    try {
      await cancelBooking(booking.id, "Cancelled by patient");
      toast.success("Appointment cancelled");
      onCancelled(booking.id);
      setConfirming(false);
    } catch (err) {
      console.error("Failed to cancel booking:", err);
      toast.error("Could not cancel the appointment");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="grid w-full grid-cols-1 items-center gap-x-7 gap-y-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_16rem] rounded-[18px] border border-[#e3eaf6] bg-white px-5.5 py-7 shadow-[0_6px_22px_rgba(26,108,255,0.06)]">
      <div className="flex min-w-0 items-center gap-3.5">
        <DoctorAvatar
          id={doctor?.id ?? booking.id}
          name={doctorName}
          photoUrl={doctor?.photo_url}
          className="h-20 w-20 text-2xl"
        />
        <div className="min-w-0">
          {doctor ? (
            <Link
              to={`${DOCTOR_PATH}/${doctor.id}`}
              className="block break-words text-lg font-bold tracking-tight hover:text-brand"
            >
              Dr. {doctorName}
            </Link>
          ) : (
            <span className="block break-words text-lg font-bold tracking-tight">{doctorName}</span>
          )}
          {slot.clinic && (
            <p className="mt-1 truncate text-sm text-ink-soft">
              {slot.clinic.name}
              {/* {slot.clinic.address ? ` · ${slot.clinic.address}` : ""} */}
            </p>
          )}
          <span
            className={`mt-2 inline-block rounded-full px-3.5 py-1.5 text-xs font-bold ${status.className}`}
          >
            {status.label}
          </span>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-1 text-sm">
        <span className="font-semibold text-ink">
          {dateFmt.format(startOf(booking))}
        </span>
        <span className="text-ink-soft">
          {slot.start_time}
          {slot.end_time ? ` – ${slot.end_time}` : ""}
        </span>
        {booking.reason && (
          <span className="truncate text-ink-muted">Reason: {booking.reason}</span>
        )}
        {booking.status === BookingStatus.CANCELLED &&
          booking.cancellation_reason && (
            <span className="truncate text-ink-muted">
              {booking.cancellation_reason}
            </span>
          )}
      </div>

      <div className="flex flex-wrap gap-2.5 md:justify-end">
        {confirming ? (
          <>
            <button
              type="button"
              disabled={busy}
              onClick={() => setConfirming(false)}
              className={`${btn} border border-slate-200 bg-white text-ink-soft hover:bg-gray-100`}
            >
              Keep it
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={handleCancel}
              className={`${btn} bg-red-600 font-bold text-white hover:bg-red-700`}
            >
              {busy ? "Cancelling…" : "Yes, cancel"}
            </button>
          </>
        ) : (
          <>
            {canCancel && (
              <button
                type="button"
                onClick={() => setConfirming(true)}
                className={`${btn} border border-red-200 bg-white text-red-600 hover:bg-red-50`}
              >
                Cancel
              </button>
            )}
            {booking.status === BookingStatus.COMPLETED && (
              <button
                type="button"
                onClick={() => setShowResult(true)}
                className={`${btn} bg-brand text-white hover:opacity-90`}
              >
                View result
              </button>
            )}
            {doctor && (
              <Link
                to={`${DOCTOR_PATH}/${doctor.id}`}
                className={`${btn} border border-slate-200 bg-white text-brand hover:bg-gray-100`}
              >
                Doctor profile
              </Link>
            )}
          </>
        )}
      </div>
      <ResultDialog
        bookingId={showResult ? booking.id : null}
        onClose={() => setShowResult(false)}
      />
    </article>
  );
}

export default function MyAppointments() {
  const { user } = useAuth();
  const userId = user?.id ?? user?.userId;
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading",
  );
  const [params, setParams] = useSearchParams();
  const [now] = useState(() => Date.now());
  const rawFilter = params.get("status");
  const filter: Filter = isFilter(rawFilter) ? rawFilter : "ALL";

  useEffect(() => {
    if (!userId) return;
    const controller = new AbortController();

    async function load() {
      setStatus("loading");
      try {
        const data = await getPatientBookings(controller.signal);
        setBookings(data);
        setStatus("success");
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error("Failed to load appointments:", err);
        setStatus("error");
      }
    }

    void load();
    return () => controller.abort();
  }, [userId]);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      ALL: bookings.length,
      PENDING: 0,
      CHECKED_IN: 0,
      COMPLETED: 0,
      NO_SHOW: 0,
      CANCELLED: 0,
    };
    bookings.forEach((b) => {
      if (b.status in c) c[b.status] += 1;
    });
    return c;
  }, [bookings]);

  const visible = useMemo(() => {
    const list = bookings.filter((b) => filter === "ALL" || b.status === filter);
    const upcoming = list
      .filter((b) => startOf(b).getTime() >= now)
      .sort((a, b) => startOf(a).getTime() - startOf(b).getTime());
    const past = list
      .filter((b) => startOf(b).getTime() < now)
      .sort((a, b) => startOf(b).getTime() - startOf(a).getTime());
    return [...upcoming, ...past];
  }, [bookings, filter, now]);

  function selectFilter(value: Filter) {
    setParams(value === "ALL" ? {} : { status: value }, { replace: true });
  }

  function markCancelled(id: string) {
    setBookings((list) =>
      list.map((b) =>
        b.id === id
          ? {
              ...b,
              status: BookingStatus.CANCELLED,
              cancellation_reason: "Cancelled by patient",
            }
          : b,
      ),
    );
  }

  return (
    <div className="relative min-h-screen flex-1 bg-[#fbfffd]">
      <section className="bg-[#e9f1ff] px-6 pb-22 pt-16 md:px-12">
        <div className="mx-auto max-w-275">
          <div className="text-xs font-semibold tracking-[0.12em] text-[#3d5a99]">
            MY APPOINTMENTS
          </div>
          <h1 className="mb-3.5 mt-3 max-w-170 text-[40px] font-extrabold leading-[1.1] tracking-tight md:text-5xl">
            Your <span className="text-[#2563eb]">Appointments</span>
          </h1>
          <p className="max-w-140 text-base leading-relaxed text-ink-soft">
            Track your upcoming visits, review past ones and cancel a booking
            you can no longer attend.
          </p>
        </div>
      </section>

      <section className="-mt-12 px-6 md:px-5">
        <div
          role="tablist"
          aria-label="Filter appointments by status"
          className="mx-auto flex max-w-275 flex-wrap items-center gap-2 rounded-[22px] border border-[#e3eaf6] bg-white p-3 shadow-[0_16px_44px_rgba(50,108,255,0.12)]"
        >
          {FILTERS.map((f) => {
            const active = f.value === filter;
            return (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectFilter(f.value)}
                className={`${tab} ${active ? tabActive : tabIdle}`}
              >
                {f.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                    active ? "bg-white/20 text-white" : "bg-blue-50 text-brand"
                  }`}
                >
                  {counts[f.value]}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="px-6 pb-18 pt-12 md:px-12">
        <div
          className={`mx-auto flex max-w-275 flex-col gap-3.5 transition-opacity ${
            status === "loading" ? "opacity-60" : ""
          }`}
        >
          {status === "error" && (
            <p role="alert" className="text-center text-ink-soft">
              Could not load your appointments. Please try again.
            </p>
          )}

          {status === "loading" && bookings.length === 0 && (
            <p className="text-center text-ink-soft">Loading appointments…</p>
          )}

          {status === "success" && visible.length === 0 && (
            <div className="rounded-[18px] border border-dashed border-[#d5e1f5] bg-white px-6 py-14 text-center">
              <p className="text-lg font-bold text-ink">
                {filter === "ALL"
                  ? "You have no appointments yet"
                  : `No ${FILTERS.find((f) => f.value === filter)?.label.toLowerCase()} appointments`}
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                Find a doctor and book your first visit in a few clicks.
              </p>
              <Link
                to="/dashboard/patient/search"
                className="mt-5 inline-block rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white hover:bg-brand/90"
              >
                Find a doctor
              </Link>
            </div>
          )}

          {visible.map((b) => (
            <AppointmentRow
              key={b.id}
              booking={b}
              now={now}
              onCancelled={markCancelled}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
