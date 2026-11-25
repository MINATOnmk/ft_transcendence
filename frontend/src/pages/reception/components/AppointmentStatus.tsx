import { Badge } from "@/components/ui/badge";
import type { BookingStatus } from "@/APIs/bookingApi";

const statusStyles = {
  PENDING: { label: "Pending", className: "bg-amber-50 text-amber-800" },
  CHECKED_IN: { label: "Checked in", className: "bg-blue-50 text-blue-700" },
  COMPLETED: {
    label: "Completed",
    className: "bg-emerald-50 text-emerald-800",
  },
  CANCELLED: { label: "Cancelled", className: "bg-red-50 text-red-700" },
  NO_SHOW: { label: "No show", className: "bg-slate-100 text-slate-600" },
};

export function AppointmentStatus({ status }: { status: BookingStatus }) {
  const style = statusStyles[status];
  return (
    <Badge
      variant="secondary"
      className={`h-auto rounded-md border-0 px-2.5 py-1 text-sm font-semibold ${style.className}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {style.label}
    </Badge>
  );
}
