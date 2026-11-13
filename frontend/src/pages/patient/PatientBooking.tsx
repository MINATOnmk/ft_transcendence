import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "@/APIs/api";
import { getProfileDoctor, type ApiDoctor } from "@/APIs/doctorSearchApi";
import { useAuth } from "@/context/useAuth";
import type { PatientType } from "@/types/UsersTypes";

interface Slot {
  start_time: string;
  end_time: string;
  isAvailable: boolean;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function getErrorMessage(error: unknown, fallback: string) {
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}

export default function PatientBooking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { profile } = useAuth();
  const patient = profile as PatientType | null;
  const [doctor, setDoctor] = useState<ApiDoctor | null>(null);
  const [date, setDate] = useState(today);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");
  const [loadingDoctor, setLoadingDoctor] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    void getProfileDoctor(id, controller.signal)
      .then(setDoctor)
      .catch((loadError: unknown) => {
        if (!controller.signal.aborted) {
          setError(getErrorMessage(loadError, "Unable to load this doctor."));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingDoctor(false);
      });
    return () => controller.abort();
  }, [id]);

  useEffect(() => {
    if (!doctor?.clinic_id || !id || !date) return;
    setLoadingSlots(true);
    setSelectedSlot(null);
    setError(null);
    void api
      .get<Slot[]>("/slots/availability", {
        params: { doctor_id: id, clinic_id: doctor.clinic_id, date },
      })
      .then((response) => setSlots(response.data ?? []))
      .catch((loadError: unknown) => {
        setSlots([]);
        setError(getErrorMessage(loadError, "Unable to load available slots."));
      })
      .finally(() => setLoadingSlots(false));
  }, [date, doctor?.clinic_id, id]);

  const availableSlots = useMemo(
    () => slots.filter((slot) => slot.isAvailable),
    [slots],
  );

  async function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!id || !doctor?.clinic_id || !selectedSlot) {
      setError("Choose an available appointment time.");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      const patientId =
        patient?.id ?? (await api.get<PatientType>("/patient/me")).data.id;
      await api.post("/booking", {
        patient_id: patientId,
        doctor_id: id,
        clinic_id: doctor.clinic_id,
        date,
        start_time: selectedSlot.start_time,
        end_time: selectedSlot.end_time,
        reason: reason.trim() || undefined,
        notes: notes.trim() || undefined,
      });
      setSuccess(true);
    } catch (submitError: unknown) {
      setError(getErrorMessage(submitError, "Unable to create the booking."));
    } finally {
      setSubmitting(false);
    }
  }

  if (loadingDoctor) {
    return <p className="p-6 text-slate-600">Loading doctor...</p>;
  }

  if (!doctor || !id) {
    return (
      <section className="space-y-4 p-6">
        <p className="text-red-600">{error ?? "Doctor not found."}</p>
        <Link className="font-semibold text-blue-600" to="/dashboard/patient/search">
          Back to doctor search
        </Link>
      </section>
    );
  }

  if (success) {
    return (
      <section className="space-y-4 p-6">
        <h1 className="text-3xl font-semibold text-slate-900">Booking created</h1>
        <p className="text-slate-600">
          Your appointment with Dr. {doctor.first_name} {doctor.last_name} is confirmed.
        </p>
        <button
          type="button"
          className="rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white"
          onClick={() => navigate("/dashboard/patient/queue")}
        >
          View my queue
        </button>
      </section>
    );
  }

  return (
    <section className="max-w-3xl space-y-6 p-6">
      <div>
        <Link className="text-sm font-semibold text-blue-600" to={`/dashboard/patient/doctors/${id}`}>
          ← Back to doctor profile
        </Link>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">
          Book with Dr. {doctor.first_name} {doctor.last_name}
        </h1>
      </div>

      <form className="space-y-5 rounded-2xl border bg-white p-6 shadow-sm" onSubmit={submitBooking}>
        <label className="block space-y-2">
          <span className="font-medium text-slate-700">Appointment date</span>
          <input
            className="w-full rounded-lg border px-3 py-2"
            type="date"
            min={today()}
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
          />
        </label>

        <div>
          <p className="mb-2 font-medium text-slate-700">Available times</p>
          {loadingSlots ? (
            <p className="text-slate-500">Loading available times...</p>
          ) : availableSlots.length === 0 ? (
            <p className="text-slate-500">No available times for this date.</p>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {availableSlots.map((slot) => (
                <button
                  type="button"
                  key={`${slot.start_time}-${slot.end_time}`}
                  className={`rounded-lg border px-3 py-2 ${
                    selectedSlot === slot
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 hover:border-blue-600"
                  }`}
                  onClick={() => setSelectedSlot(slot)}
                >
                  {slot.start_time} - {slot.end_time}
                </button>
              ))}
            </div>
          )}
        </div>

        <label className="block space-y-2">
          <span className="font-medium text-slate-700">Reason (optional)</span>
          <input
            className="w-full rounded-lg border px-3 py-2"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            maxLength={500}
          />
        </label>

        <label className="block space-y-2">
          <span className="font-medium text-slate-700">Notes (optional)</span>
          <textarea
            className="w-full rounded-lg border px-3 py-2"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            maxLength={1000}
            rows={3}
          />
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={submitting || !selectedSlot || loadingSlots}
          className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Booking..." : "Confirm booking"}
        </button>
      </form>
    </section>
  );
}
