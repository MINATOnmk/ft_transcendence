import type { ReceptionBooking } from "@/APIs/bookingApi";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { avatarTint } from "@/components/layouts/DoctorRow.utils";
import { formatDate, getInitials } from "@/utils/helperFunctions";
import { doctorName, patientName } from "@/pages/reception/appointmentHelpers";
import { AppointmentStatus } from "@/pages/reception/components/AppointmentStatus";

interface AppointmentDetailsProps {
  booking: ReceptionBooking | undefined;
  onClose: () => void;
}

export function AppointmentDetails({
  booking,
  onClose,
}: AppointmentDetailsProps) {
  if (!booking) return null;

  const date = formatDate(`${booking.slot.date}T12:00:00`);
  const time = booking.slot.start_time.slice(0, 5);

  return (
    <Dialog
      open={true}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="globale-card-style max-h-[85dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
            <dd className="mt-1 flex items-center gap-3 font-semibold text-slate-900">
              <Avatar className={"size-20!"} size="lg">
                {booking.patient?.photo_url && (
                  <AvatarImage src={booking.patient.photo_url} alt="" />
                )}
                <AvatarFallback className={avatarTint(booking.patient_id)}>
                  {getInitials(
                    booking.patient?.firstName ?? "?",
                    booking.patient?.lastName ?? "",
                  )}
                </AvatarFallback>
              </Avatar>
            </dd>
          <DialogTitle className="text-lg font-bold text-slate-900">
            Appointment details
          </DialogTitle>
          <DialogDescription>
            {date} · {time}
          </DialogDescription>
        </DialogHeader>
        <AppointmentStatus status={booking.status} />
        <dl className="grid gap-5 text-sm">
          <div>
            <dt className="font-semibold text-slate-500">Patient</dt>
            <dd className="mt-1 font-semibold text-slate-900">
              {patientName(booking)}
            </dd>
            {booking.patient?.phone && (
              <dd className="mt-1">
                <a
                  href={`tel:${booking.patient.phone}`}
                  className="text-(--primary-color) hover:underline"
                >
                  {booking.patient.phone}
                </a>
              </dd>
            )}
          </div>
          <div>
            <dt className="font-semibold text-slate-500">Doctor</dt>
            <dd className="mt-1 text-slate-900">Dr. {doctorName(booking)}</dd>
            {booking.slot.doctor?.specialty?.name && (
              <dd className="mt-1 text-slate-500">
                {booking.slot.doctor.specialty.name}
              </dd>
            )}
          </div>
          <div>
            <dt className="font-semibold text-slate-500">Reason for visit</dt>
            <dd className="mt-1 whitespace-pre-wrap break-words text-slate-700">
              {booking.reason || "Not provided"}
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-500">Notes</dt>
            <dd className="mt-1 whitespace-pre-wrap break-words text-slate-700">
              {booking.notes || "No notes"}
            </dd>
          </div>
          {booking.status === "CANCELLED" && booking.cancellation_reason && (
            <div>
              <dt className="font-semibold text-slate-500">
                Cancellation reason
              </dt>
              <dd className="mt-1 whitespace-pre-wrap break-words text-slate-700">
                {booking.cancellation_reason}
              </dd>
            </div>
          )}
        </dl>
      </DialogContent>
    </Dialog>
  );
}
