import type { ReceptionBooking } from "@/APIs/bookingApi";

export function getLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function patientName(booking: ReceptionBooking): string {
  const patient = booking.patient;
  if (!patient) return "Unknown patient";

  const firstName = patient.firstName || "";
  const lastName = patient.lastName || "";
  return `${firstName} ${lastName}`.trim() || "Unknown patient";
}

export function doctorName(booking: ReceptionBooking): string {
  const doctor = booking.slot.doctor;
  if (!doctor) return "Deleted doctor";

  const firstName = doctor.first_name || "";
  const lastName = doctor.last_name || "";
  return `${firstName} ${lastName}`.trim() || "Unknown doctor";
}

export function filterAppointments(
  bookings: ReceptionBooking[],
  filter: string,
  query: string,
  doctorId: string,
): ReceptionBooking[] {
  const search = query.trim().toLowerCase();
  let result = bookings.filter((booking) => {
    const names = `${patientName(booking)} ${doctorName(booking)}`;
    return names.toLowerCase().includes(search);
  });

  if (doctorId !== "ALL") {
    result = result.filter((booking) => booking.slot.doctor_id === doctorId);
  }

  if (filter !== "ALL") {
    result = result.filter((booking) => booking.status === filter);
  }

  result.sort((first, second) => {
    const timeOrder = first.slot.start_time.localeCompare(
      second.slot.start_time,
    );
    if (timeOrder !== 0) return timeOrder;
    return first.id.localeCompare(second.id);
  });

  return result;
}

export function canCheckIn(booking: ReceptionBooking): boolean {
  return booking.status === "PENDING";
}
