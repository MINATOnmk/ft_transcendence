import type { ReactNode } from "react";
import {
  LuCalendarCheck,
  LuCalendarDays,
  LuCircleAlert,
  LuClock,
  LuCoffee,
} from "react-icons/lu";
import { weekDays, type WorkingHourEmployee } from "@/types/UsersTypes";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StateCard } from "./StateCard";

interface WeeklyScheduleProps {
  workingHours: WorkingHourEmployee[];
  isLoading?: boolean;
  error?: string;
  onRetry?: () => void;
}

interface ScheduleDay {
  name: weekDays;
  shifts: WorkingHourEmployee[];
  minutes: number;
}

function getMinutes(time: string) {
  const parts = time.split(":");
  const hours = Number(parts[0]);
  const minutes = Number(parts[1]);
  return hours * 60 + minutes;
}

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return hours + "h";
  }
  if (hours === 0) {
    return remainingMinutes + "m";
  }
  return hours + "h " + remainingMinutes + "m";
}

function ScheduleCard({ children }: { children: ReactNode }) {
  return (
    <Card className="gap-0 rounded-3xl border border-[#e5edf9] bg-white py-0 shadow-sm ring-0">
      <div className="flex items-center gap-3 border-b border-[#e8eef9] p-5 sm:p-6">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#eaf2ff] text-[#1a6cff]">
          <LuCalendarDays className="size-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-[#0b1437]">Weekly schedule</h2>
          <p className="mt-1 text-sm text-[#5b6783]">
            Regular working hours, Monday to Sunday.
          </p>
        </div>
      </div>
      {children}
    </Card>
  );
}

export function WeeklySchedule({
  workingHours,
  isLoading = false,
  error = "",
  onRetry,
}: WeeklyScheduleProps) {
  if (isLoading) {
    return (
      <ScheduleCard>
        <div role="status" aria-busy="true" className="space-y-4 p-6">
          <span className="sr-only">Loading weekly schedule...</span>
          {Object.values(weekDays).map(function (day) {
            return <Skeleton key={day} className="h-14 w-full rounded-xl" />;
          })}
        </div>
      </ScheduleCard>
    );
  }

  if (error) {
    let retryButton = null;
    if (onRetry) {
      retryButton = (
        <Button
          type="button"
          variant="outline"
          onClick={onRetry}
          className="mt-5"
        >
          Try again
        </Button>
      );
    }

    return (
      <ScheduleCard>
        <div
          role="alert"
          className="flex flex-col items-center px-6 py-14 text-center"
        >
          <LuCircleAlert
            className="mb-4 size-9 text-red-500"
            aria-hidden="true"
          />
          <h3 className="font-bold text-[#0b1437]">
            Could not load the schedule
          </h3>
          <p className="mt-2 text-sm text-[#5b6783]">{error}</p>
          {retryButton}
        </div>
      </ScheduleCard>
    );
  }

  if (workingHours.length === 0) {
    return (
      <ScheduleCard>
        <div role="status" className="px-6 py-14 text-center">
          <h3 className="font-bold text-[#0b1437]">No schedule assigned yet</h3>
          <p className="mt-2 text-sm text-[#5b6783]">
            Working hours will appear here once the clinic administrator assigns
            a schedule.
          </p>
        </div>
      </ScheduleCard>
    );
  }

  const days: ScheduleDay[] = [];
  let workingDays = 0;
  let weeklyMinutes = 0;

  for (const dayName of Object.values(weekDays)) {
    const shifts = workingHours.filter(function (shift) {
      return shift.day_of_week === dayName && shift.is_working;
    });

    shifts.sort(function (first, second) {
      return first.start_time.localeCompare(second.start_time);
    });

    let dayMinutes = 0;
    for (const shift of shifts) {
      dayMinutes =
        dayMinutes + getMinutes(shift.end_time) - getMinutes(shift.start_time);
    }

    if (shifts.length > 0) {
      workingDays = workingDays + 1;
    }

    weeklyMinutes = weeklyMinutes + dayMinutes;
    days.push({ name: dayName, shifts: shifts, minutes: dayMinutes });
  }

  const today = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "Africa/Casablanca",
  }).format(new Date());

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StateCard
          title="Working days"
          subtitle="Days with an assigned shift"
          number={workingDays}
          Icon={LuCalendarCheck}
          primary
        />
        <StateCard
          title="Weekly hours"
          subtitle="Hours across all shifts"
          number={Number((weeklyMinutes / 60).toFixed(2))}
          Icon={LuClock}
        />
        <StateCard
          title="Days off"
          subtitle="Days without a scheduled shift"
          number={7 - workingDays}
          Icon={LuCoffee}
        />
      </div>

      <ScheduleCard>
        <Table aria-label="Weekly working hours">
          <TableHeader>
            <TableRow className="border-[#e8eef9] bg-[#f8faff]">
              <TableHead scope="col" className="px-4 sm:px-6">
                Day
              </TableHead>
              <TableHead scope="col" className="px-3">
                Working hours
              </TableHead>
              <TableHead scope="col" className="hidden px-3 md:table-cell">
                Total hours
              </TableHead>
              <TableHead scope="col" className="px-4 text-right sm:px-6">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {days.map(function (day) {
              return <ScheduleDayRow key={day.name} day={day} today={today} />;
            })}
          </TableBody>
        </Table>
        <p className="border-t border-[#e8eef9] bg-[#fafcff] px-5 py-4 text-xs text-[#5b6783] sm:px-6">
          Contact the clinic administrator to request changes to working hours.
        </p>
      </ScheduleCard>
    </div>
  );
}

function ScheduleDayRow({ day, today }: { day: ScheduleDay; today: string }) {
  let rowClass = "border-[#edf1f8] hover:bg-[#fafcff]";
  let todayBadge = null;

  if (day.name === today) {
    rowClass = "border-[#edf1f8] bg-[#f0f6ff] hover:bg-[#eaf2ff]";
    todayBadge = <Badge className="bg-[#dbe8ff] text-[#0f55d6]">Today</Badge>;
  }

  let shiftList = <span className="text-sm text-[#7b8aa3]">No shifts</span>;
  let duration = "—";
  let status = "Day off";
  let statusClass = "bg-slate-100 text-slate-500";

  if (day.shifts.length > 0) {
    duration = formatDuration(day.minutes);
    status = "Working";
    statusClass = "bg-emerald-50 text-emerald-700";
    shiftList = (
      <ul className="flex flex-wrap gap-2" aria-label={day.name + " shifts"}>
        {day.shifts.map(function (shift, index) {
          let shiftKey = shift.id;
          if (!shiftKey) {
            shiftKey = shift.start_time + "-" + index;
          }

          return (
            <li
              key={shiftKey}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#eaf2ff] px-2.5 py-2 text-xs font-semibold text-[#1957b8] sm:text-sm"
            >
              <LuClock
                className="hidden shrink-0 sm:block"
                aria-hidden="true"
              />
              <time dateTime={shift.start_time}>
                {shift.start_time.slice(0, 5)}
              </time>
              <span>–</span>
              <time dateTime={shift.end_time}>
                {shift.end_time.slice(0, 5)}
              </time>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <TableRow className={rowClass}>
      <TableHead scope="row" className="h-auto px-4 py-5 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-[#0b1437]">{day.name}</span>
          {todayBadge}
        </div>
      </TableHead>
      <TableCell className="whitespace-normal px-3 py-4">{shiftList}</TableCell>
      <TableCell className="hidden px-3 py-4 text-sm text-[#5b6783] md:table-cell">
        {duration}
      </TableCell>
      <TableCell className="px-4 py-4 text-right sm:px-6">
        <Badge className={statusClass}>{status}</Badge>
      </TableCell>
    </TableRow>
  );
}
