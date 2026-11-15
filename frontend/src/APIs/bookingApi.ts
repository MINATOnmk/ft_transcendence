import api from "./api";

// mirrors backend/src/booking/enums/booking-status.enum.ts
export const BookingStatus = {
  PENDING: "PENDING",
  CHECKED_IN: "CHECKED_IN",
  NO_SHOW: "NO_SHOW",
  CANCELLED: "CANCELLED",
  COMPLETED: "COMPLETED",
} as const;
export type BookingStatus = (typeof BookingStatus)[keyof typeof BookingStatus];

export interface BookingDoctor {
  id: string;
  first_name: string;
  last_name: string;
  photo_url?: string | null;
  phone?: string | null;
}

export interface BookingClinic {
  id: string;
  name: string;
  address?: string | null;
  phone?: string | null;
}

export interface BookingSlot {
  id: string;
  doctor_id: string;
  clinic_id: string;
  date: string; // "YYYY-MM-DD"
  start_time: string; // "HH:mm"
  end_time: string; // "HH:mm"
  doctor?: BookingDoctor;
  clinic?: BookingClinic;
}

export interface Booking {
  id: string;
  patient_id: string;
  slot_id: string;
  slot: BookingSlot;
  reason: string | null;
  notes: string | null;
  status: BookingStatus;
  cancellation_reason: string | null;
  created_at: string;
  updated_at: string;
}

/** All bookings of one patient, with the doctor and clinic of each slot. */
export async function getPatientBookings(
  patientId: string,
  signal?: AbortSignal,
): Promise<Booking[]> {
  const { data } = await api.get<Booking[]>("/booking", {
    params: { patient_id: patientId },
    signal,
  });
  return data;
}

export async function cancelBooking(
  id: string,
  cancellationReason?: string,
): Promise<void> {
  await api.patch(`/booking/${id}`, {
    status: BookingStatus.CANCELLED,
    ...(cancellationReason ? { cancellation_reason: cancellationReason } : {}),
  });
}
