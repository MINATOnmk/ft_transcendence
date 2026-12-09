import { useEffect, useRef, useState } from "react";
import { LuRefreshCw, LuSearch } from "react-icons/lu";
import { toast } from "react-toastify";
import {
  cancelBooking,
  checkInBooking,
  type BookingUpdate,
  type ReceptionBooking,
} from "@/APIs/bookingApi";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { avatarTint } from "@/components/layouts/DoctorRow.utils";
import { getErrorMessage } from "@/services/authService";
import { formatDate, getInitials } from "@/utils/helperFunctions";
import {
  canCheckIn,
  doctorName,
  filterAppointments,
  getLocalDate,
  patientName,
} from "../appointmentHelpers";
import { AppointmentDetails } from "@/components/custom-ui/dialogs/AppointmentDetails";
import { AppointmentStatus } from "./AppointmentStatus";

const filters = [
  { value: "ALL", label: "All" },
  { value: "CHECKED_IN", label: "Checked in" },
  { value: "PENDING", label: "Pending" },
  { value: "COMPLETED", label: "Completed" },
];

interface AppointmentsTableProps {
  bookings: ReceptionBooking[];
  selectedDate: string;
  isLoading: boolean;
  hasLoaded: boolean;
  onRefresh: () => void;
  onDateChange: (date: string) => void;
  onBookingUpdated: (booking: BookingUpdate) => void;
}

export function AppointmentsTable({
  bookings,
  selectedDate,
  isLoading,
  hasLoaded,
  onRefresh,
  onDateChange,
  onBookingUpdated,
}: AppointmentsTableProps) {
  const tableBodyRef = useRef<HTMLDivElement>(null);
  const [reservedHeight, setReservedHeight] = useState(0);
  const [filter, setFilter] = useState("ALL");
  const [query, setQuery] = useState("");
  const [doctorId, setDoctorId] = useState("ALL");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [checkingInId, setCheckingInId] = useState<string | null>(null);
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState("");
  const [isCancelling, setIsCancelling] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const today = getLocalDate(new Date(now));
  const isToday = selectedDate === today;
  const dateLabel = formatDate(`${selectedDate}T12:00:00`);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const doctors: { id: string; name: string }[] = [];
  for (const booking of bookings) {
    const id = booking.slot.doctor_id;
    if (!id) continue;
    const alreadyAdded = doctors.find((doctor) => doctor.id === id);

    if (!alreadyAdded) {
      doctors.push({ id, name: doctorName(booking) });
    }
  }
  doctors.sort((first, second) => first.name.localeCompare(second.name));

  const filteredBookings = filterAppointments(
    bookings,
    filter,
    query,
    doctorId,
  );
  const selectedBooking = bookings.find((booking) => booking.id === selectedId);
  const bookingToCancel = bookings.find((booking) => booking.id === cancelId);
  const selectedDoctor = doctors.find((doctor) => doctor.id === doctorId);

  function handleDateChange(date: string) {
    if (!date || date === selectedDate) return;

    setReservedHeight(
      tableBodyRef.current?.getBoundingClientRect().height ?? 0,
    );
    setFilter("ALL");
    setQuery("");
    setDoctorId("ALL");
    setSelectedId(null);
    setCancelId(null);
    setCancelReason("");
    onDateChange(date);
  }

  async function handleCheckIn(booking: ReceptionBooking) {
    if (checkingInId !== null || isCancelling) return;
    if (!canCheckIn(booking)) return;

    setCheckingInId(booking.id);
    try {
      const updated = await checkInBooking(booking.id);
      onBookingUpdated(updated);
      toast.success(`${patientName(booking)} checked in.`);
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not check in this patient."));
    } finally {
      setCheckingInId(null);
    }
  }

  function closeCancelDialog() {
    if (isCancelling) return;
    setCancelId(null);
    setCancelReason("");
  }

  async function handleCancel() {
    if (!bookingToCancel || bookingToCancel.status !== "PENDING") return;
    if (checkingInId !== null || isCancelling) return;

    setIsCancelling(true);
    try {
      const updated = await cancelBooking(
        bookingToCancel.id,
        cancelReason.trim(),
      );
      onBookingUpdated(updated);
      toast.success("Booking cancelled.");
      setCancelId(null);
      setCancelReason("");
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not cancel this booking."));
    } finally {
      setIsCancelling(false);
    }
  }

  return (
    <Card className="globale-card-style mt-7 w-full">
      <Tabs
        value={filter}
        onValueChange={(value) => setFilter(String(value))}
        className="gap-5"
      >
        <CardHeader className="gap-5 px-0 pt-0">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <CardTitle
                role="heading"
                aria-level={2}
                className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl"
              >
                {isToday && "Today's "}
                <span className="capitalize text-(--primary-color)">
                  appointments
                </span>
              </CardTitle>
              <CardDescription className="mt-2 text-sm text-slate-500">
                Bookings for {dateLabel}. Monitor arrivals and keep the day on
                track.
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Label htmlFor="appointment-date" className="sr-only">
                Appointment date
              </Label>
              <Input
                id="appointment-date"
                type="date"
                value={selectedDate}
                onChange={(event) => handleDateChange(event.target.value)}
                className="h-11 w-auto rounded-xl border-[#e3eaf6] bg-white"
              />
              <Button
                type="button"
                variant="outline"
                className="btnGhost h-11 rounded-xl px-4"
                disabled={isToday}
                onClick={() => handleDateChange(today)}
              >
                Today
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="btnGhost size-11 rounded-xl"
                aria-label="Refresh appointments"
                title="Refresh appointments"
                onClick={onRefresh}
                disabled={isLoading}
              >
                <LuRefreshCw
                  aria-hidden="true"
                  className={isLoading ? "motion-safe:animate-spin" : undefined}
                />
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <TabsList
              aria-label="Filter appointments"
              className="h-auto min-h-11 w-full flex-wrap rounded-xl bg-slate-100 p-1 sm:w-auto"
            >
              {filters.map((item) => (
                <TabsTrigger
                  key={item.value}
                  value={item.value}
                  className="h-9 cursor-pointer rounded-lg px-3 font-semibold text-slate-500 data-active:text-(--primary-color) sm:px-4"
                >
                  {item.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="flex min-w-0 flex-col gap-3 sm:flex-row xl:max-w-lg xl:flex-1">
              <div className="relative min-w-0 flex-1">
                <LuSearch
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                />
                <Input
                  aria-label="Search patient or doctor"
                  placeholder="Search patient or doctor"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="h-11 rounded-xl border-[#e3eaf6] bg-white pl-9"
                />
              </div>
              <Select
                value={doctorId}
                onValueChange={(value) => setDoctorId(value ?? "ALL")}
              >
                <SelectTrigger
                  aria-label="Filter by doctor"
                  className="h-11 w-full rounded-xl border-[#e3eaf6] bg-white px-2.5 py-1 text-base text-slate-600 data-[size=default]:h-11 md:text-sm sm:w-48"
                >
                  <SelectValue>
                    {selectedDoctor
                      ? `Dr. ${selectedDoctor.name}`
                      : "All doctors"}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All doctors</SelectItem>
                  {doctors.map((doctor) => (
                    <SelectItem key={doctor.id} value={doctor.id}>
                      Dr. {doctor.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent
          ref={tableBodyRef}
          aria-busy={isLoading}
          style={!hasLoaded ? { minHeight: reservedHeight } : undefined}
          className="px-0 pb-0"
        >
          {isLoading && !hasLoaded && (
            <p role="status" className="py-6 text-sm text-slate-500">
              Loading appointments…
            </p>
          )}
          {!isLoading && !hasLoaded && (
            <p role="status" className="py-6 text-sm text-slate-500">
              Could not load appointments. Use Refresh to retry.
            </p>
          )}
          {hasLoaded && (
            <>
              <TabsContent value={filter}>
                <div className="overflow-hidden rounded-xl">
                  <Table className="min-w-[740px]">
                    <TableHeader className="bg-slate-50">
                      <TableRow className="border-y-2 border-slate-200 hover:bg-transparent">
                        {["Time", "Patient", "Doctor", "Status", "Action"].map(
                          (heading) => (
                            <TableHead
                              key={heading}
                              className={`px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-500 ${heading === "Action" ? "text-right" : ""}`}
                            >
                              {heading}
                            </TableHead>
                          ),
                        )}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredBookings.length === 0 && (
                        <TableRow>
                          <TableCell
                            colSpan={5}
                            className="px-4 py-12 text-center text-sm text-slate-500"
                          >
                            {bookings.length === 0
                              ? `No appointments scheduled for ${dateLabel}.`
                              : "No appointments match your filters."}
                          </TableCell>
                        </TableRow>
                      )}
                      {filteredBookings.map((booking) => (
                        <TableRow
                          key={booking.id}
                          className="border-b border-slate-100 transition-colors last:border-b-0 hover:bg-slate-50"
                        >
                          <TableCell className="px-4 py-4 font-bold text-slate-700">
                            {booking.slot.start_time.slice(0, 5)}
                          </TableCell>
                          <TableCell className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <Avatar size="lg">
                                {booking.patient?.photo_url && (
                                  <AvatarImage
                                    src={booking.patient.photo_url}
                                    alt=""
                                  />
                                )}
                                <AvatarFallback
                                  className={`font-semibold ${avatarTint(booking.patient_id)}`}
                                >
                                  {getInitials(
                                    booking.patient?.firstName ?? "?",
                                    booking.patient?.lastName ?? "",
                                  )}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-bold text-slate-900">
                                  {patientName(booking)}
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                  {booking.patient?.phone ||
                                    "No phone provided"}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="px-4 py-4">
                            <p className="font-bold text-slate-900">
                              Dr. {doctorName(booking)}
                            </p>
                            {booking.slot.doctor?.specialty?.name && (
                              <p className="mt-1 text-xs text-slate-500">
                                {booking.slot.doctor.specialty.name}
                              </p>
                            )}
                          </TableCell>
                          <TableCell className="px-4 py-4">
                            <AppointmentStatus status={booking.status} />
                          </TableCell>
                          <TableCell className="px-4 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="outline"
                                className="h-9 rounded-lg border-[#e3eaf6] text-slate-600"
                                onClick={() => setSelectedId(booking.id)}
                                aria-label={`View appointment for ${patientName(booking)}`}
                              >
                                View
                              </Button>
                              {canCheckIn(booking) && (
                                <Button
                                  variant="outline"
                                  className="h-9 rounded-lg border-blue-100 bg-blue-50 text-(--primary-color) hover:bg-blue-100"
                                  disabled={
                                    checkingInId !== null || isCancelling
                                  }
                                  onClick={() => handleCheckIn(booking)}
                                  aria-label={`Check in ${patientName(booking)}`}
                                >
                                  {checkingInId === booking.id
                                    ? "Checking in…"
                                    : "Check in"}
                                </Button>
                              )}
                              {booking.status === "PENDING" && (
                                <Button
                                  variant="outline"
                                  className="h-9 rounded-lg border-red-100 text-red-700 hover:bg-red-50 hover:text-red-800"
                                  disabled={
                                    checkingInId !== null || isCancelling
                                  }
                                  onClick={() => setCancelId(booking.id)}
                                  aria-label={`Cancel booking for ${patientName(booking)}`}
                                >
                                  Cancel
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
              <p
                role="status"
                className="mt-4 border-t border-slate-100 pt-4 text-xs text-slate-500"
              >
                Showing {filteredBookings.length} of {bookings.length}{" "}
                appointments
              </p>
            </>
          )}
        </CardContent>
      </Tabs>
      <AppointmentDetails
        booking={selectedBooking}
        onClose={() => setSelectedId(null)}
      />
      <Dialog
        open={bookingToCancel !== undefined}
        onOpenChange={(open) => {
          if (!open) closeCancelDialog();
        }}
      >
        <DialogContent
          className="globale-card-style sm:max-w-lg"
          showCloseButton={!isCancelling}
        >
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-slate-900">
              Cancel booking
            </DialogTitle>
            <DialogDescription>
              {bookingToCancel &&
                `Cancel ${patientName(bookingToCancel)}'s appointment with Dr. ${doctorName(bookingToCancel)} on ${formatDate(`${bookingToCancel.slot.date}T12:00:00`)} at ${bookingToCancel.slot.start_time.slice(0, 5)}?`}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="cancellation-reason">Reason (optional)</Label>
            <Textarea
              id="cancellation-reason"
              value={cancelReason}
              onChange={(event) => setCancelReason(event.target.value)}
              maxLength={1000}
              disabled={isCancelling}
              placeholder="Why is this appointment being cancelled?"
              className="rounded-xl border-[#e3eaf6]"
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              disabled={isCancelling}
              onClick={closeCancelDialog}
            >
              Keep booking
            </Button>
            <Button
              variant="destructive"
              disabled={isCancelling || checkingInId !== null}
              onClick={handleCancel}
            >
              {isCancelling ? "Cancelling…" : "Cancel booking"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
