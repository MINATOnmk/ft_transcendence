import { useEffect, useState, type ChangeEvent } from "react";
import { getClinicDoctors } from "@/APIs/workingHoursApi";
import { DashTitle } from "@/components/custom-ui/DashTitle";
import { EmployeeSchedule } from "@/components/custom-ui/EmployeeSchedule";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/useAuth";
import { getErrorMessage } from "@/services/authService";
import { UserRole, type DoctorType } from "@/types/UsersTypes";

interface SchedulePageContentProps {
  userId: string;
  clinicId: string;
  isReception: boolean;
}

export default function WeeklySchedulePage() {
  const { user, profile } = useAuth();

  if (!user || !profile) {
    return (
      <p role="alert" className="p-6">
        Could not load your account. Please sign in again.
      </p>
    );
  }

  let userId = profile.user_id;
  if (user.id) {
    userId = user.id;
  } else if (user.userId) {
    userId = user.userId;
  }

  let clinicId = "";
  if ("clinic_id" in profile) {
    clinicId = profile.clinic_id;
  }

  if (!userId || !clinicId) {
    return (
      <p role="alert" className="p-6">
        Could not find your clinic. Please reload the page.
      </p>
    );
  }

  return (
    <SchedulePageContent
      key={userId + "-" + clinicId}
      userId={userId}
      clinicId={clinicId}
      isReception={user.role === UserRole.RECEPTION_EMPLOYEE}
    />
  );
}

function SchedulePageContent({
  userId,
  clinicId,
  isReception,
}: SchedulePageContentProps) {
  const [doctors, setDoctors] = useState<DoctorType[]>([]);
  const [selectedUserId, setSelectedUserId] = useState(userId);
  const [isLoadingDoctors, setIsLoadingDoctors] = useState(isReception);
  const [doctorError, setDoctorError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!isReception) {
      return;
    }

    const controller = new AbortController();

    async function loadDoctors() {
      try {
        const data = await getClinicDoctors(clinicId, controller.signal);
        const clinicDoctors = data.filter(function (doctor) {
          return doctor.clinic_id === clinicId && Boolean(doctor.user_id);
        });

        clinicDoctors.sort(function (first, second) {
          const firstName = first.first_name + " " + first.last_name;
          const secondName = second.first_name + " " + second.last_name;
          return firstName.localeCompare(secondName);
        });

        if (!controller.signal.aborted) {
          setDoctors(clinicDoctors);
        }
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setDoctorError(
            getErrorMessage(
              requestError,
              "Could not load the clinic's doctors.",
            ),
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingDoctors(false);
        }
      }
    }

    loadDoctors();

    return function cancelRequest() {
      controller.abort();
    };
  }, [clinicId, isReception, retryCount]);

  function selectSchedule(event: ChangeEvent<HTMLSelectElement>) {
    setSelectedUserId(event.target.value);
  }

  function retryDoctors() {
    setDoctorError("");
    setIsLoadingDoctors(true);
    setRetryCount(retryCount + 1);
  }

  let doctorMessage = null;
  if (isLoadingDoctors) {
    doctorMessage = (
      <p role="status" className="text-sm text-slate-500">
        Loading doctors...
      </p>
    );
  } else if (doctorError) {
    doctorMessage = (
      <div
        role="alert"
        className="flex flex-wrap items-center gap-3 text-sm text-red-600"
      >
        <p>{doctorError}</p>
        <Button type="button" variant="outline" onClick={retryDoctors}>
          Try again
        </Button>
      </div>
    );
  } else if (doctors.length === 0) {
    doctorMessage = (
      <p className="text-sm text-slate-500">
        No doctors have been added to this clinic yet.
      </p>
    );
  }

  let title = "My weekly schedule";
  let description = "See your assigned shifts and days off at a glance.";
  let scheduleSelector = null;

  if (isReception) {
    title = "Weekly schedules";
    description = "View your schedule or choose a doctor from your clinic.";
    scheduleSelector = (
      <Card className="gap-3 rounded-2xl border border-[#e5edf9] p-5 ring-0">
        <Label htmlFor="schedule-employee">View schedule</Label>
        <select
          id="schedule-employee"
          value={selectedUserId}
          onChange={selectSchedule}
          disabled={isLoadingDoctors}
          className="h-11 w-full rounded-xl border border-[#dfe7f7] bg-white px-3 text-sm text-[#0b1437] outline-none focus:border-[#1a6cff] focus:ring-2 focus:ring-blue-100 disabled:opacity-60 sm:max-w-sm"
        >
          <option value={userId}>My schedule</option>
          <optgroup label="Doctors">
            {doctors.map(function (doctor) {
              return (
                <option key={doctor.id} value={doctor.user_id}>
                  Dr. {doctor.first_name} {doctor.last_name}
                </option>
              );
            })}
          </optgroup>
        </select>
        {doctorMessage}
      </Card>
    );
  }

  return (
    <>
      <DashTitle
        subtitle="Weekly working hours"
        title={title}
        Description={description}
      />
      <section
        aria-label="Weekly schedules"
        className="relative -mt-12 w-full space-y-6 px-6 pb-18 md:px-12"
      >
        {scheduleSelector}
        <EmployeeSchedule
          key={selectedUserId}
          userId={selectedUserId}
          clinicId={clinicId}
        />
      </section>
    </>
  );
}
