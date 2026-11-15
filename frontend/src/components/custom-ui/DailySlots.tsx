import { useState, useEffect } from "react";
import api from "@/APIs/api";

export type TimeSlot = {
  start_time: string;
  end_time: string;
  isAvailable: boolean;
};

type DailySlotsProps = {
  doctorId: string;
  clinicId: string;
  selectedDate: string;
  selectedSlot: TimeSlot | null;
  onSelectSlot: (slot: TimeSlot) => void;
};

export function DailySlots({
  doctorId,
  clinicId,
  selectedDate,
  selectedSlot,
  onSelectSlot,
}: DailySlotsProps) {
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setSlots([]);
    console.log(
      "Doctor ID:",
      doctorId,
      "Clinic ID:",
      clinicId,
      "Selected date:",
      selectedDate,
    );

    api
      .post(
        `/slots/availability`,
        {
          doctor_id: doctorId,
          clinic_id: clinicId,
          date: selectedDate,
        },
        { signal: controller.signal },
      )
      .then((res) => {
        const slotList = Array.isArray(res.data) ? res.data : res.data.data;
        setSlots(slotList);
      })
      .catch((err) => console.error("Failed to fetch slots:", err))
      .finally(() => setLoading(false));
  }, [doctorId, selectedDate]);

  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading slots...</p>;
  }

  if (slots.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No slots available for this day.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
      {slots.map((slot) => {
        const isSelected = selectedSlot?.start_time === slot.start_time;

        return (
          <button
            key={slot.start_time}
            type="button"
            disabled={!slot.isAvailable}
            onClick={() => onSelectSlot(slot)}
            className={`rounded-md border py-2 px-2 text-xs font-medium transition
              ${isSelected ? "border-primary bg-blue-600 text-primary-foreground" : ""}
              ${
                !slot.isAvailable
                  ? "cursor-not-allowed opacity-40 bg-muted line-through"
                  : "hover:border-primary"
              }
            `}
          >
            {slot.start_time}
          </button>
        );
      })}
    </div>
  );
}
