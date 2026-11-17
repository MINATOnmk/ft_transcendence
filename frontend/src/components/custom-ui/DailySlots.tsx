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
        if (controller.signal.aborted) return;
        const slotList = Array.isArray(res.data) ? res.data : res.data.data;
        setSlots(slotList ?? []);
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          console.error("Failed to fetch slots:", err);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [doctorId, clinicId, selectedDate]);

  if (loading) {
    return (
      <div className="h-48 overflow-y-auto" role="status">
        <p className="text-sm text-muted-foreground">Loading slots...</p>
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className="h-48 overflow-y-auto">
        <p className="text-sm text-muted-foreground">
          No slots available for this day.
        </p>
      </div>
    );
  }

  return (
    <div className="grid h-48 grid-cols-3 content-start gap-2 overflow-y-auto pr-1">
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
