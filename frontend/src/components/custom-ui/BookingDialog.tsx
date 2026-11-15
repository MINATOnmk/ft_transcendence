import { useState } from "react";
import api from "@/APIs/api";
import { Button } from "@/components/ui/button";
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
import { DateSelection } from "./Dateselection";
import { DailySlots, type TimeSlot } from "./DailySlots";

export function BookingDialog({
  test,
  doctor,
  patientId,
}: {
  test: string;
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

     console.log({
      patient_id: patientId,
      doctor_id: doctor.id,
      clinic_id: doctor.clinic_id,
      date: selectedDate,
      start_time: selectedSlot.start_time,
      end_time: selectedSlot.end_time,
      reason: reason.trim(),
      notes: notes.trim(),
    });
    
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
      setSelectedDate(null);
      setSelectedSlot(null);
      setReason("");
      setNotes("");
      setOpen(false);
    } catch (error) {
      console.error("Booking failed:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<div className={test}>Book appointment</div>} />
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
              placeholder="e.g., General consultation"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </Field>

          <Field>
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Input
              id="notes"
              placeholder="e.g., First appointment"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </Field>
        </FieldGroup>

        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button
            type="button"
            onClick={handleBooking}
            disabled={
              !selectedDate || !selectedSlot || !reason.trim() || submitting
            }
          >
            {submitting ? "Booking..." : "Confirm Booking"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
