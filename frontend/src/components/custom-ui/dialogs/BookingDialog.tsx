import { useState } from "react";
import api from "@/APIs/api";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import type { DoctorProfileData } from "@/pages/DoctorProfile/DoctorProfile";
import { DateSelection } from "@/components/custom-ui/Dateselection";
import { DailySlots, type TimeSlot } from "@/components/custom-ui/DailySlots";
import { toast } from "react-toastify";
import { isAxiosError } from "axios";

export function BookingDialog({
  className,
  doctor,
  patientId,
}: {
  className: string;
  doctor: DoctorProfileData;
  patientId: string;
}) {
  const [open, setOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleBooking = async () => {
    if (!selectedDate || !selectedSlot) return;

    setSubmitting(true);
    try {
      await api.post("/booking", {
        patient_id: patientId,
        doctor_id: doctor.id,
        clinic_id: doctor.clinic_id,
        date: selectedDate,
        start_time: selectedSlot.start_time,
        end_time: selectedSlot.end_time,
        reason: reason.trim(),
        notes: notes.trim(),
      });
      toast.success("Appointment booked successfully!");
      setSelectedDate(null);
      setSelectedSlot(null);
      setReason("");
      setNotes("");
      setOpen(false);
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 409) {
        toast.error("This time slot was just booked. Please choose another.");
        setSelectedSlot(null);
      } else if (
        isAxiosError(error) &&
        error.response?.status === 400 &&
        typeof error.response.data?.message === "string"
      ) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Could not book your appointment. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button type="button" className={className}>
            Book appointment
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader className="flex-row">
          <Avatar className="h-11 w-11">
            <AvatarImage src={doctor.photoUrl} alt={doctor.name} />
            <AvatarFallback className="bg-blue-50 text-blue-600 font-medium">
              {doctor.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .substring(0, 2)
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <DialogTitle className="text-lg font-semibold tracking-tight">
              Book appointment
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              {doctor.name} · {doctor.speciality}
            </DialogDescription>
          </div>
        </DialogHeader>

        <FieldGroup>
          <Field>
            <DateSelection
              doctorId={doctor.user_id}
              selectedDate={selectedDate}
              onSelectDate={(date) => {
                setSelectedDate(date);
                setSelectedSlot(null);
              }}
            />
          </Field>

          {selectedDate && (
            <Field>
              <Label>Available Slots</Label>
              <DailySlots
                doctorId={doctor.id}
                clinicId={doctor.clinic_id}
                selectedDate={selectedDate}
                selectedSlot={selectedSlot}
                onSelectSlot={setSelectedSlot}
              />
            </Field>
          )}

          <Field>
            <Label htmlFor="reason">Reason for visit</Label>
            <Input
              id="reason"
              maxLength={200}
              placeholder="e.g., General consultation"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </Field>

          <Field>
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              maxLength={2000}
              placeholder="e.g., First appointment"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </Field>
        </FieldGroup>

        <DialogFooter className="mx-0 mb-0 flex-row gap-3 rounded-none border-0 bg-transparent p-0 pt-2 sm:justify-start">
          <Button
            className="h-11 min-w-0 flex-1 rounded-xl bg-[#2166ff] px-3 text-sm font-bold text-white shadow-none hover:bg-[#1855df] focus-visible:ring-blue-500/30 sm:h-12 sm:text-base"
            type="button"
            onClick={handleBooking}
            disabled={
              !selectedDate || !selectedSlot || !reason.trim() || submitting
            }
          >
            {submitting ? "Booking..." : "Confirm appointment"}
          </Button>
          <DialogClose
            render={
              <Button
                type="button"
                variant="outline"
                className="h-11 shrink-0 rounded-xl border-[#dfe7f7] bg-white px-4 text-sm font-bold text-[#10183f] shadow-none hover:bg-blue-50 sm:h-12 sm:px-5 sm:text-base"
              >
                Cancel
              </Button>
            }
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
