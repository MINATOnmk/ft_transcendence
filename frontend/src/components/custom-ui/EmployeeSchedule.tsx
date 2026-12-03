import { useEffect, useState } from "react";
import { getEmployeeWorkingHours } from "@/APIs/workingHoursApi";
import { getErrorMessage } from "@/services/authService";
import type { WorkingHourEmployee } from "@/types/UsersTypes";
import { WeeklySchedule } from "./WeeklySchedule";

interface EmployeeScheduleProps {
  userId: string;
  clinicId: string;
}

export function EmployeeSchedule({ userId, clinicId }: EmployeeScheduleProps) {
  const [workingHours, setWorkingHours] = useState<WorkingHourEmployee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadSchedule() {
      try {
        const hours = await getEmployeeWorkingHours(userId, controller.signal);
        const clinicHours = hours.filter(function (shift) {
          return shift.clinic_id === clinicId;
        });

        if (!controller.signal.aborted) {
          setWorkingHours(clinicHours);
        }
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(
            getErrorMessage(requestError, "Please try again in a moment."),
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadSchedule();

    return function cancelRequest() {
      controller.abort();
    };
  }, [userId, clinicId, retryCount]);

  function retry() {
    setError("");
    setIsLoading(true);
    setRetryCount(retryCount + 1);
  }

  return (
    <WeeklySchedule
      workingHours={workingHours}
      isLoading={isLoading}
      error={error}
      onRetry={retry}
    />
  );
}
