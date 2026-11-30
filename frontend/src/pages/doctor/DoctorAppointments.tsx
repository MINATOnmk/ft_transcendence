import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import api from "@/APIs/api";
import {
  BookingStatus,
  checkInBooking,
  getReceptionBookings,
  type ReceptionBooking,
} from "@/APIs/bookingApi";
import { DashTitle } from "@/components/custom-ui/DashTitle";
import { AppointmentStatus } from "@/pages/reception/components/AppointmentStatus";
import { getLocalDate, patientName } from "@/pages/reception/appointmentHelpers";
import { useAuth } from "@/context/useAuth";
import { getErrorMessage } from "@/services/authService";

type Filter = "ALL" | BookingStatus;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: BookingStatus.PENDING, label: "Pending" },
  { value: BookingStatus.CHECKED_IN, label: "Checked in" },
  { value: BookingStatus.COMPLETED, label: "Completed" },
  { value: BookingStatus.NO_SHOW, label: "No show" },
  { value: BookingStatus.CANCELLED, label: "Cancelled" },
];

async function updateBookingStatus(id: string, status: BookingStatus) {
  if (status === BookingStatus.CHECKED_IN) {
    await checkInBooking(id);
    return;
  }

  await api.patch(`/booking/${id}`, { status });
}

export default function DoctorAppointments() {
  const { profile } = useAuth();
  const doctorId = profile?.id;

  const [selectedDate, setSelectedDate] = useState(() => getLocalDate(new Date()));
  const [statusFilter, setStatusFilter] = useState<Filter>("ALL");
  const [query, setQuery] = useState("");
  const [bookings, setBookings] = useState<ReceptionBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!doctorId) return;
    const controller = new AbortController();

    async function load() {
      setIsLoading(true);
      try {
        const data = await getReceptionBookings(selectedDate, controller.signal);
        if (controller.signal.aborted) return;
        setBookings(data.filter((booking) => booking.slot.doctor_id === doctorId));
      } catch (err) {
        if (controller.signal.aborted) return;
        toast.error(getErrorMessage(err, "Could not load appointments."));
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void load();
    return () => controller.abort();
  }, [doctorId, selectedDate]);

  const visibleBookings = useMemo(() => {
    const search = query.trim().toLowerCase();
    return bookings
      .filter((booking) => statusFilter === "ALL" || booking.status === statusFilter)
      .filter((booking) => {
        if (!search) return true;
        const patient = patientName(booking).toLowerCase();
        return patient.includes(search);
      })
      .sort((a, b) => a.slot.start_time.localeCompare(b.slot.start_time));
  }, [bookings, query, statusFilter]);

  async function handleStatusChange(id: string, status: BookingStatus) {
    try {
      await updateBookingStatus(id, status);
      setBookings((current) =>
        current.map((booking) => (booking.id === id ? { ...booking, status } : booking)),
      );
      toast.success("Appointment updated");
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not update appointment status."));
    }
  }

  return (
    <>
      <DashTitle
        subtitle="DOCTOR APPOINTMENTS"
        title="Consultation Schedule"
        Description="Filter appointments by date and status, then update each visit state quickly."
      />

      <section className="relative -mt-12 w-full px-6 pb-18 md:px-12">
        <div className="rounded-[18px] border border-[#e3eaf6] bg-white p-5 md:p-6">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <input
              type="date"
              value={selectedDate}
              onChange={(event) => setSelectedDate(event.target.value)}
              className="h-11 rounded-xl border border-[#dce6f8] px-3 text-sm"
            />
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value as Filter)}
              className="h-11 rounded-xl border border-[#dce6f8] px-3 text-sm"
            >
              {FILTERS.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search patient"
              className="h-11 rounded-xl border border-[#dce6f8] px-3 text-sm"
            />
          </div>

          <div className="mt-5 space-y-3">
            {isLoading && <p className="text-sm text-[#5b6783]">Loading appointments...</p>}

            {!isLoading && visibleBookings.length === 0 && (
              <p className="text-sm text-[#5b6783]">No appointments match your filters.</p>
            )}

            {!isLoading &&
              visibleBookings.map((booking) => (
                <article
                  key={booking.id}
                  className="rounded-xl border border-[#edf2fb] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-[#0b1437]">{patientName(booking)}</p>
                      <p className="text-sm text-[#5b6783]">
                        {booking.slot.start_time}
                        {booking.slot.end_time ? ` - ${booking.slot.end_time}` : ""}
                        {booking.reason ? ` · ${booking.reason}` : ""}
                      </p>
                    </div>
                    <AppointmentStatus status={booking.status} />
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {booking.status === BookingStatus.PENDING && (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(booking.id, BookingStatus.CHECKED_IN)}
                        className="rounded-lg bg-[#1a6cff] px-3 py-2 text-xs font-semibold text-white"
                      >
                        Check in
                      </button>
                    )}

                    {booking.status === BookingStatus.CHECKED_IN && (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(booking.id, BookingStatus.COMPLETED)}
                        className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white"
                      >
                        Mark completed
                      </button>
                    )}

                    {booking.status === BookingStatus.PENDING && (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(booking.id, BookingStatus.NO_SHOW)}
                        className="rounded-lg bg-slate-700 px-3 py-2 text-xs font-semibold text-white"
                      >
                        Mark no-show
                      </button>
                    )}
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
