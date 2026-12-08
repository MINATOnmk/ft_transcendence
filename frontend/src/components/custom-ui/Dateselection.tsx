import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight} from "lucide-react";
import api from "@/APIs/api"
type DateSelectionProps = {
  doctorId: string | number;
  selectedDate: string | null;
  onSelectDate: (date: string) => void;
};

type ScheduleItem = {
  id: string;
  day_of_week: string;
  start_time: string;
  end_time: string;
  is_working: boolean;
};
const weekFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function getWeekDates(weekOffset: number): string[] {
  const dates: string[] = [];
  const today = new Date();
  today.setDate(today.getDate() + weekOffset * 7);

  for (let i = 0; i < 7; i++) {
    const day = new Date(today);
    day.setDate(today.getDate() + i);
    dates.push(day.toISOString().split("T")[0]);
  }
  return dates;
}
export function DateSelection({
  doctorId,
  selectedDate,
  onSelectDate,
}: DateSelectionProps) {
  const [weekOffset, setWeekOffset] = useState(0);
  const [workingDays, setWorkingDays] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
    console.log('doctor id : ',doctorId);
  const weekDates = getWeekDates(weekOffset);
  const weekLabel = weekFormatter.formatRange(
    new Date(weekDates[0]),
    new Date(weekDates[weekDates.length - 1]),
  );
  useEffect(() => {
    setLoading(true);
    api
      .get(`/working-hours/employee/ByEmpoyee/${doctorId}`) 
      .then((res) => {
        const scheduleList: ScheduleItem[] = res.data.data;


        const activeDayNames = scheduleList
          .filter((item) => item.is_working)
          .map((item) => item.day_of_week.toLowerCase());

        setWorkingDays(activeDayNames);
      })
      .catch((err) => console.error("Failed to fetch doctor schedule:", err))
      .finally(() => setLoading(false));
  }, [doctorId]);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Select Date</span>
        <div className="flex gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-7 w-7"
            disabled={weekOffset === 0}
            onClick={() => setWeekOffset((prev) => prev - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-7 w-7"
            onClick={() => setWeekOffset((prev) => prev + 1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <p aria-live="polite" className="text-sm text-muted-foreground">
        {weekLabel}
      </p>
      <div className="grid grid-cols-7 gap-1">
        {weekDates.map((dateStr) => {
          const dateObj = new Date(`${dateStr}T00:00:00`);
          const shortDay = dateObj.toLocaleDateString("en-US", { weekday: "short" }); // "Mon"
          const fullDayLower = dateObj
            .toLocaleDateString("en-US", { weekday: "long" })
            .toLowerCase();
          const dayNum = dateObj.getDate();

          const isWorking = workingDays.includes(fullDayLower);
          const isSelected = selectedDate === dateStr;

          return (
            <button
              key={dateStr}
              type="button"
              disabled={loading || !isWorking}
              onClick={() => onSelectDate(dateStr)}
              className={`flex flex-col items-center rounded-md border p-2 text-xs transition
                ${isSelected ? "border-primary bg-blue-600 text-primary-foreground" : ""}
                ${!isWorking ? "cursor-not-allowed opacity-40 bg-muted" : "hover:border-primary"}
              `}
            >
              <span>{shortDay}</span>
              <span className="font-semibold">{dayNum}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
