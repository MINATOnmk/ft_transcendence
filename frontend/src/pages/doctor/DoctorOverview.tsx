import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import {
  BookingStatus,
  getReceptionBookings,
  type ReceptionBooking,
} from "@/APIs/bookingApi";
import { DashTitle } from "@/components/custom-ui/DashTitle";
import { StateCard } from "@/components/custom-ui/StateCard";
import { AppointmentStatus } from "@/pages/reception/components/AppointmentStatus";
import { getLocalDate, patientName } from "@/pages/reception/appointmentHelpers";
import { useAuth } from "@/context/useAuth";
import { getErrorMessage } from "@/services/authService";
import { LuCalendarDays, LuCircleCheck, LuClock, LuUsers } from "react-icons/lu";

function startAt(booking: ReceptionBooking) {
  return new Date(`${booking.slot.date}T${booking.slot.start_time ?? "00:00"}`);
}

export default function DoctorOverview() {
  const { profile } = useAuth();
  const [selectedDate] = useState(() => getLocalDate(new Date()));
  const [bookings, setBookings] = useState<ReceptionBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const doctorId = profile?.id;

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
        toast.error(getErrorMessage(err, "Could not load your appointments."));
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void load();
    return () => controller.abort();
  }, [doctorId, selectedDate]);

  const sorted = useMemo(() => {
    return [...bookings].sort((a, b) => startAt(a).getTime() - startAt(b).getTime());
  }, [bookings]);

  const stats = useMemo(
    () => [
      {
        title: "Today appointments",
        subtitle: "All your booked visits for today",
        number: bookings.length,
        Icon: LuCalendarDays,
        primary: true,
      },
      {
        title: "Pending",
        subtitle: "Waiting to start",
        number: bookings.filter((booking) => booking.status === BookingStatus.PENDING).length,
        Icon: LuClock,
      },
      {
        title: "Checked in",
        subtitle: "Patient in clinic",
        number: bookings.filter((booking) => booking.status === BookingStatus.CHECKED_IN).length,
        Icon: LuUsers,
      },
      {
        title: "Completed",
        subtitle: "Finished consultations",
        number: bookings.filter((booking) => booking.status === BookingStatus.COMPLETED).length,
        Icon: LuCircleCheck,
      },
    ],
    [bookings],
  );

  return (
    <>
      <DashTitle
        subtitle="DOCTOR OVERVIEW"
        title={`Welcome back, ${profile?.first_name ?? "Doctor"}`}
        Description="Track your daily consultations, patient flow and completed visits."
      />

      <section className="relative -mt-12 w-full px-6 pb-18 md:px-12">
        {!isLoading && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <StateCard
                key={stat.title}
                title={stat.title}
                subtitle={stat.subtitle}
                number={stat.number}
                Icon={stat.Icon}
                primary={stat.primary}
              />
            ))}
          </div>
        )}

        <div className="mt-6 rounded-[18px] border border-[#e3eaf6] bg-white p-5 md:p-6">
          <h2 className="text-lg font-bold text-[#0b1437]">Today timeline</h2>
          <p className="mt-1 text-sm text-[#5b6783]">Your appointments ordered by start time.</p>

          <div className="mt-4 space-y-3">
            {isLoading && <p className="text-sm text-[#5b6783]">Loading appointments...</p>}

            {!isLoading && sorted.length === 0 && (
              <p className="text-sm text-[#5b6783]">No appointments for today.</p>
            )}

            {!isLoading &&
              sorted.map((booking) => (
                <article
                  key={booking.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#edf2fb] px-4 py-3"
                >
                  <div>
                    <p className="font-semibold text-[#0b1437]">{patientName(booking)}</p>
                    <p className="text-sm text-[#5b6783]">
                      {booking.slot.start_time}
                      {booking.slot.end_time ? ` - ${booking.slot.end_time}` : ""}
                    </p>
                  </div>
                  <AppointmentStatus status={booking.status} />
                </article>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
