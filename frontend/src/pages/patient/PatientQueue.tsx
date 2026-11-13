import { useCallback, useEffect, useState } from "react";
import api from "@/APIs/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/useAuth";
import type { PatientType } from "@/types/UsersTypes";

interface QueueItem {
  bookingId: string;
  patientId: string;
  queueNumber: number;
  currentQueue: number;
  patientsAhead: number;
  status: string;
}

interface PatientQueueBooking {
  booking_id: string;
  doctor_id: string;
  date: string;
  status: string;
  queue_number: number | null;
  patients_ahead: number | null;
  current_queue: number | null;
}

interface PatientQueueResponse {
  queues: QueueItem[][];
  patient_bookings: PatientQueueBooking[];
}

type BookingFilter = "ALL" | "PENDING" | "COMPLETED" | "CANCELLED";

export default function PatientQueue() {
  const { profile } = useAuth();
  const patient = profile as PatientType | null;
  const [data, setData] = useState<PatientQueueResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<BookingFilter>("ALL");
  const [cancellingBookingId, setCancellingBookingId] = useState<string | null>(
    null,
  );

  const loadQueue = useCallback(async () => {
    try {
      const patientId =
        patient?.id ?? (await api.get<PatientType>("/patient/me")).data.id;
      const response = await api.get<PatientQueueResponse>(
        `/queue/patient/${patientId}`,
      );
      setData(response.data);
      setError(null);
    } catch {
      setError("Unable to load your queue.");
    } finally {
      setLoading(false);
    }
  }, [patient?.id]);

  const cancelBooking = async (bookingId: string) => {
    if (!window.confirm("Cancel this booking?")) return;

    try {
      setCancellingBookingId(bookingId);
      setError(null);
      await api.patch(`/booking/${bookingId}`, {
        status: "CANCELLED",
        cancellation_reason: "Cancelled by patient",
      });
      await loadQueue();
    } catch {
      setError("Unable to cancel this booking.");
    } finally {
      setCancellingBookingId(null);
    }
  };

  useEffect(() => {
    void loadQueue();
    const interval = window.setInterval(() => void loadQueue(), 15000);
    return () => window.clearInterval(interval);
  }, [loadQueue]);

  if (loading) {
    return <p className="p-6 text-slate-600">Loading your queue...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-600">{error}</p>;
  }

  const bookings = data?.patient_bookings ?? [];
  const filteredBookings =
    filter === "ALL"
      ? bookings
      : bookings.filter((booking) => booking.status === filter);

  return (
    <section className="space-y-6 p-6">
      <div>
        <p className="text-sm font-medium uppercase text-blue-600">Patient</p>
        <h1 className="text-3xl font-semibold text-slate-900">My queue</h1>
        <p className="mt-1 text-slate-600">
          Track every appointment and your position in each doctor&apos;s queue.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
        {(["ALL", "PENDING", "COMPLETED", "CANCELLED"] as const).map(
          (status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                filter === status
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {status === "ALL"
                ? "All"
                : status.charAt(0) + status.slice(1).toLowerCase()}
            </button>
          ),
        )}
      </div>

      {filteredBookings.length === 0 ? (
        <Card>
          <CardContent className="p-6 text-slate-600">
            {bookings.length === 0
              ? "You do not have any bookings yet."
              : `No ${filter.toLowerCase()} appointments found.`}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredBookings.map((booking) => (
            <Card key={booking.booking_id}>
              <CardHeader>
                <CardTitle>Appointment queue</CardTitle>
                <p className="text-sm text-slate-500">{booking.date}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-sm text-slate-500">Your number</p>
                    <p className="text-5xl font-bold text-blue-600">
                      {booking.queue_number ?? "-"}
                    </p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                    {booking.status}
                  </span>
                </div>
                <p className="text-slate-600">
                  {booking.queue_number === null
                    ? "This booking is not currently in the active queue."
                    : `${booking.patients_ahead ?? 0} patient(s) ahead of you. Current turn: ${booking.current_queue ?? "-"}.`}
                </p>
                <p className="text-xs text-slate-400">
                  Doctor ID: {booking.doctor_id}
                </p>
                {(booking.status === "PENDING" ||
                  booking.status === "CHECKED_IN") && (
                  <button
                    type="button"
                    className="w-full rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={cancellingBookingId === booking.booking_id}
                    onClick={() => void cancelBooking(booking.booking_id)}
                  >
                    {cancellingBookingId === booking.booking_id
                      ? "Cancelling..."
                      : "Cancel booking"}
                  </button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
