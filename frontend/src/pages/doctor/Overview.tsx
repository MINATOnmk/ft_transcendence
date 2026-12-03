import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  LuCalendarDays,
  LuCircleCheck,
  LuClock,
  LuUsers,
} from "react-icons/lu";
import {
  BookingStatus,
  getReceptionBookings,
  type BookingUpdate,
  type ReceptionBooking,
} from "@/APIs/bookingApi";
import { DashTitle } from "@/components/custom-ui/DashTitle";
import { StateCard } from "@/components/custom-ui/StateCard";
import { useAuth } from "@/context/useAuth";
import { getErrorMessage } from "@/services/authService";
import { formatDate } from "@/utils/helperFunctions";
import { getLocalDate } from "../reception/appointmentHelpers";
import { DoctorAppointmentsTable } from "./components/DoctorAppointmentsTable";

export default function DoctorOverview() {
  const { profile } = useAuth();
  const [selectedDate, setSelectedDate] = useState(() =>
    getLocalDate(new Date()),
  );
  const [bookings, setBookings] = useState<ReceptionBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const today = getLocalDate(new Date());
  const isToday = selectedDate === today;
  const dateLabel = formatDate(`${selectedDate}T12:00:00`);

  useEffect(() => {
    const controller = new AbortController();

    async function loadBookings() {
      setIsLoading(true);
      setHasError(false);
      try {
        const data = await getReceptionBookings(
          selectedDate,
          controller.signal,
        );
        if (!controller.signal.aborted) setBookings(data);
      } catch (err) {
        if (!controller.signal.aborted) {
          setHasError(true);
          toast.error(
            getErrorMessage(
              err,
              "Could not load your appointments for this date.",
            ),
          );
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    loadBookings();
    return () => controller.abort();
  }, [selectedDate]);

  function handleDateChange(date: string) {
    if (!date || date === selectedDate) return;

    setIsLoading(true);
    setHasError(false);
    setBookings([]);
    setSelectedDate(date);
  }

  function handleBookingUpdated(updated: BookingUpdate) {
    setBookings((current) =>
      current.map((booking) =>
        booking.id === updated.id
          ? {
              ...booking,
              status: updated.status,
              updated_at: updated.updated_at,
              cancellation_reason:
                updated.cancellation_reason ?? booking.cancellation_reason,
            }
          : booking,
      ),
    );
  }

  function countByStatus(status: BookingStatus) {
    return bookings.filter((booking) => booking.status === status).length;
  }

  const stats = [
    {
      title: isToday ? "Today's appointments" : "Appointments",
      subtitle: isToday
        ? "All statuses, for today"
        : `All statuses, ${dateLabel}`,
      number: bookings.length,
      Icon: LuCalendarDays,
      primary: true,
    },
    {
      title: "Pending arrivals",
      subtitle: "Appointments awaiting check-in",
      number: countByStatus(BookingStatus.PENDING),
      Icon: LuClock,
    },
    {
      title: "Checked-in patients",
      subtitle: "Waiting to be seen by you",
      number: countByStatus(BookingStatus.CHECKED_IN),
      Icon: LuUsers,
    },
    {
      title: "Completed visits",
      subtitle: "Finished consultations",
      number: countByStatus(BookingStatus.COMPLETED),
      Icon: LuCircleCheck,
    },
  ];

  return (
    <>
      <DashTitle
        subtitle={`Doctor overview · ${dateLabel}`}
        title={`Welcome back, Dr. ${profile?.first_name ?? ""}`}
        Description="Follow your appointments, see who is waiting, and complete visits."
      />

      <section
        aria-label={`Appointments for ${dateLabel}`}
        aria-busy={isLoading}
        className="relative -mt-12 w-full px-6 pb-18 md:px-12"
      >
        {!isLoading && !hasError && (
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
        <DoctorAppointmentsTable
          bookings={bookings}
          selectedDate={selectedDate}
          isLoading={isLoading}
          hasError={hasError}
          onDateChange={handleDateChange}
          onBookingUpdated={handleBookingUpdated}
        />
      </section>
    </>
  );
}
