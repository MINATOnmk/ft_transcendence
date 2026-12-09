import api from "./api";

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
  specialty?: { id: string; name: string } | null;
}

export interface BookingClinic {
  id: string;
  name: string;
  address?: string | null;
  phone?: string | null;
}

export interface BookingSlot {
  id: string;
  doctor_id: string | null;
  clinic_id: string | null;
  date: string; // "YYYY-MM-DD"
  start_time: string; // "HH:mm"
  end_time: string; // "HH:mm"
  doctor?: BookingDoctor | null;
  clinic?: BookingClinic | null;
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

export interface ReceptionBooking extends Booking {
  patient: {
    id: string;
    firstName: string;
    lastName: string;
    phone: string | null;
    photo_url: string | null;
  } | null;
}

export interface BookingUpdate {
  id: string;
  status: BookingStatus;
  updated_at: string;
  cancellation_reason?: string | null;
}

export async function getReceptionBookings(
  date: string,
  signal?: AbortSignal,
): Promise<ReceptionBooking[]> {
  const { data } = await api.get<ReceptionBooking[]>("/booking", {
    params: { date },
    signal,
  });
  return data;
}

export async function checkInBooking(id: string): Promise<BookingUpdate> {
  const { data } = await api.patch<BookingUpdate>(`/booking/${id}`, {
    status: BookingStatus.CHECKED_IN,
  });
  return data;
}

export async function completeBooking(id: string): Promise<BookingUpdate> {
  const { data } = await api.patch<BookingUpdate>(`/booking/${id}`, {
    status: BookingStatus.COMPLETED,
  });
  return data;
}

export async function getPatientBookings(
  signal?: AbortSignal,
): Promise<Booking[]> {
  const { data } = await api.get<Booking[]>("/booking/me", {
    signal,
  });
  return data;
}

export async function cancelBooking(
  id: string,
  cancellationReason?: string,
): Promise<BookingUpdate> {
  const { data } = await api.patch<BookingUpdate>(`/booking/${id}`, {
    status: BookingStatus.CANCELLED,
    ...(cancellationReason ? { cancellation_reason: cancellationReason } : {}),
  });
  return data;
}
