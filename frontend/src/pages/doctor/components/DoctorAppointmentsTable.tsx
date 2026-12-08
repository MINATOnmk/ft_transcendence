import { useState } from "react";
import { LuSearch } from "react-icons/lu";
import { toast } from "react-toastify";
import {
  completeBooking,
  type BookingUpdate,
  type ReceptionBooking,
} from "@/APIs/bookingApi";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
  filterAppointments,
  getLocalDate,
  patientName,
} from "../../reception/appointmentHelpers";
import { AppointmentDetails } from "@/components/custom-ui/dialogs/AppointmentDetails";
import { AppointmentStatus } from "../../reception/components/AppointmentStatus";
import { useNavigate } from "react-router-dom";

const filters = [
  { value: "CHECKED_IN", label: "Checked in" },
  { value: "ALL", label: "All" },
  { value: "PENDING", label: "Pending" },
  { value: "COMPLETED", label: "Completed" },
];

const headings = ["Time", "Patient", "Status", "Action"];

function canComplete(booking: ReceptionBooking) {
  return booking.status === "CHECKED_IN";
}

interface DoctorAppointmentsTableProps {
  bookings: ReceptionBooking[];
  selectedDate: string;
  isLoading: boolean;
  hasError: boolean;
  onDateChange: (date: string) => void;
  onBookingUpdated: (booking: BookingUpdate) => void;
}

export function DoctorAppointmentsTable({
  bookings,
  selectedDate,
  isLoading,
  hasError,
  onDateChange,
  onBookingUpdated,
}: DoctorAppointmentsTableProps) {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("CHECKED_IN");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [completingId, setCompletingId] = useState<string | null>(null);

  const today = getLocalDate(new Date());
  const isToday = selectedDate === today;
  const dateLabel = formatDate(`${selectedDate}T12:00:00`);

  const filteredBookings = filterAppointments(bookings, filter, query, "ALL");
  const selectedBooking = bookings.find((booking) => booking.id === selectedId);

  function handleDateChange(date: string) {
    if (!date || date === selectedDate) return;
    setQuery("");
    setSelectedId(null);
    onDateChange(date);
  }

  async function handleComplete(booking: ReceptionBooking) {
    if (completingId !== null || !canComplete(booking)) return;

    setCompletingId(booking.id);
    try {
      const updated = await completeBooking(booking.id);
      onBookingUpdated(updated);
      toast.success(`Visit with ${patientName(booking)} completed.`);
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not complete this visit."));
    } finally {
      setCompletingId(null);
    }
  }

  function emptyMessage() {
    if (bookings.length === 0) return `No appointments for ${dateLabel}.`;
    if (filter === "CHECKED_IN") return "No patient is waiting right now.";
    return "No appointments match your filters.";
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
                {isToday ? "Today's " : ""}
                <span className="text-(--primary-color)">appointments</span>
              </CardTitle>
              <CardDescription className="mt-2 text-sm text-slate-500">
                Your bookings for {dateLabel}. Complete a visit once the patient
                is checked in.
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Label htmlFor="doctor-appointment-date" className="sr-only">
                Appointment date
              </Label>
              <Input
                id="doctor-appointment-date"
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
            <div className="relative min-w-0 xl:max-w-sm xl:flex-1">
              <LuSearch
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
              />
              <Input
                aria-label="Search patient"
                placeholder="Search patient"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-11 rounded-xl border-[#e3eaf6] bg-white pl-9"
              />
            </div>
          </div>
        </CardHeader>

        <CardContent className="px-0 pb-0">
          {isLoading && (
            <p role="status" className="py-6 text-sm text-slate-500">
              Loading appointments…
            </p>
          )}

          {!isLoading && !hasError && (
            <>
              <TabsContent value={filter}>
                <div className="overflow-hidden rounded-xl">
                  <Table className="min-w-[600px]">
                    <TableHeader className="bg-slate-50">
                      <TableRow className="border-y-2 border-slate-200 hover:bg-transparent">
                        {headings.map((heading) => (
                          <TableHead
                            key={heading}
                            className={`px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-500 ${heading === "Action" ? "text-right" : ""}`}
                          >
                            {heading}
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredBookings.length === 0 && (
                        <TableRow>
                          <TableCell
                            colSpan={headings.length}
                            className="px-4 py-12 text-center text-sm text-slate-500"
                          >
                            {emptyMessage()}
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
                                  {booking.reason || "No reason given"}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="px-4 py-4">
                            <AppointmentStatus status={booking.status} />
                          </TableCell>
                          <TableCell className="px-4 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="outline"
                                className="h-9 rounded-lg border-[#e3eaf6] text-slate-600"
                                // onClick={() => setSelectedId(booking.id)}
                                onClick={() => navigate(`bookings/${booking.id}`)}
                                aria-label={`View appointment for ${patientName(booking)}`}
                              >
                                Viewwww
                              </Button>
                              {canComplete(booking) && (
                                <Button
                                  variant="outline"
                                  className="h-9 rounded-lg border-emerald-100 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                  disabled={completingId !== null}
                                  onClick={() => handleComplete(booking)}
                                  aria-label={`Complete visit with ${patientName(booking)}`}
                                >
                                  {completingId === booking.id
                                    ? "Completing…"
                                    : "Complete"}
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
    </Card>
  );
}
