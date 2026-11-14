import { useState,useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import api from "@/APIs/api";
type AvailableDate = {
  id: string;
  dayOfWeek: string;
  dayOfMonth: string;
  month: string;
};
const [availableDates, setAvailableDates] = useState<AvailableDate[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

export function DateSelection({
  doctorId,
  onDateSelect,
}: {
  doctorId:string;
  onDateSelect?: (dateId: string) => void;
}) {
useEffect(() => {
  const fetchWorkingHours = async () => {
    try {
      const response = await api.get(
        `/working-hours/employee/ByEmpoyee/${doctorId}`
      );

      const workingHours = response.data.data;
      console.log(workingHours);
    } catch (error) {
      console.error("Failed to fetch working hours:", error);
    }
  };

fetchWorkingHours();
}, [doctorId]);
  const [selectedDate, setSelectedDate] = useState<string>("2026-11-10");

  const handleSelect = (dateId: string) => {
    setSelectedDate(dateId);
    if (onDateSelect) onDateSelect(dateId);
  };

  return (
    <div className="flex flex-col space-y-3 pt-6">
      <h3 className="text-sm font-semibold">1. Choose a date</h3>

      <ScrollArea className="w-full whitespace-nowrap pb-3">
        <div className="flex w-max space-x-2">
          {availableDates.map((date) => {
            const isSelected = selectedDate === date.id;

            return (
              <Button
                key={date.id}
                type="button"
                variant={isSelected ? "default" : "outline"}
                onClick={() => handleSelect(date.id)}

                className={`flex h-[72px] w-[60px] flex-col items-center justify-center gap-0.5 rounded-xl border font-normal transition-all
                  ${
                    isSelected
                      ? "bg-blue-600 border-blue-600 hover:bg-blue-700 text-white shadow-sm"
                      : "border-border text-foreground hover:bg-muted hover:text-foreground"
                  }
                `}
              >
                <span
                  className={`text-[11px] ${isSelected ? "text-blue-100" : "text-muted-foreground"}`}
                >
                  {date.dayOfWeek}
                </span>
                <span className="text-lg font-bold leading-none my-0.5">
                  {date.dayOfMonth}
                </span>
                <span
                  className={`text-[11px] ${isSelected ? "text-blue-100" : "text-muted-foreground"}`}
                >
                  {date.month}
                </span>
              </Button>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </div>
  );
}
