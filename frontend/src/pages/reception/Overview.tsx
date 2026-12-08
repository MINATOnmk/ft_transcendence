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
import { AppointmentsTable } from "./components/AppointmentsTable";
import { getLocalDate } from "./appointmentHelpers";

export default function ReceptionOverview() {
  const { profile } = useAuth();
  const [selectedDate, setSelectedDate] = useState(() =>
    getLocalDate(new Date()),
  );
  const [bookings, setBookings] = useState<ReceptionBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshCount, setRefreshCount] = useState(0);
  const [loadedDate, setLoadedDate] = useState<string | null>(null);

  const now = new Date();
  const today = getLocalDate(now);
  const dateLabel = formatDate(`${selectedDate}T12:00:00`);

  useEffect(() => {
    const controller = new AbortController();

    async function loadBookings() {
      setIsLoading(true);
      try {
        const data = await getReceptionBookings(
          selectedDate,
          controller.signal,
        );
        if (!controller.signal.aborted) {
          setBookings(data);
          setLoadedDate(selectedDate);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          toast.error(
            getErrorMessage(err, "Could not load appointments for this date."),
          );
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    loadBookings();
    return () => controller.abort();
  }, [selectedDate, refreshCount]);

  function handleDateChange(date: string) {
    if (!date || date === selectedDate) return;

    setIsLoading(true);
    setBookings([]);
    setSelectedDate(date);
  }

  function handleBookingUpdated(updated: BookingUpdate) {
    setBookings((currentBookings) => {
      return currentBookings.map((booking) => {
        if (booking.id !== updated.id) return booking;
        return {
          ...booking,
          status: updated.status,
          updated_at: updated.updated_at,
          cancellation_reason:
            updated.cancellation_reason ?? booking.cancellation_reason,
        };
      });
    });
  }

  const stats = [
    {
      title: selectedDate === today ? "Today's appointments" : "Appointments",
      subtitle: "All statuses, across all doctors",
      number: bookings.length,
      Icon: LuCalendarDays,
      primary: true,
    },
    {
      title: "Pending arrivals",
      subtitle: "Appointments awaiting check-in",
      number: bookings.filter(
        (booking) => booking.status === BookingStatus.PENDING,
      ).length,
      Icon: LuClock,
    },
    {
      title: "Checked-in patients",
      subtitle: "Checked in, visit not yet completed",
      number: bookings.filter(
        (booking) => booking.status === BookingStatus.CHECKED_IN,
      ).length,
      Icon: LuUsers,
    },
    {
      title: "Completed visits",
      subtitle: "Finished consultations",
      number: bookings.filter(
        (booking) => booking.status === BookingStatus.COMPLETED,
      ).length,
      Icon: LuCircleCheck,
    },
  ];

  return (
    <>
      <DashTitle
        subtitle={`Reception overview · ${dateLabel}`}
        title={`Welcome back, ${profile?.first_name}`}
        Description="Monitor appointments, check patients in, and follow completed visits."
      />

      <section
        aria-label={`Appointments for ${dateLabel}`}
        className="relative -mt-12 w-full px-6 pb-18 md:px-12"
      >
        {loadedDate !== null && (
          <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4`}>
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

        <AppointmentsTable
          bookings={bookings}
          selectedDate={selectedDate}
          isLoading={isLoading}
          hasLoaded={loadedDate === selectedDate}
          onRefresh={() => setRefreshCount(count => count + 1)}
          onDateChange={handleDateChange}
          onBookingUpdated={handleBookingUpdated}
        />
      </section>
    </>
  );
}
