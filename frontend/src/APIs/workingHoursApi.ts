import api from "./api";
import type { DoctorType, WorkingHourEmployee } from "@/types/UsersTypes";

interface EmployeeWorkingHoursResponse {
  success: boolean;
  data: WorkingHourEmployee[];
  timestamp: string;
}

interface ClinicDoctorsResponse {
  success: boolean;
  data: DoctorType[];
  timestamp: string;
}

export async function getEmployeeWorkingHours(
  userId: string,
  signal?: AbortSignal,
): Promise<WorkingHourEmployee[]> {
  const response = await api.get<EmployeeWorkingHoursResponse>(
    "/working-hours/employee/ByEmpoyee/" + userId,
    { signal: signal },
  );
  return response.data.data;
}

export async function getClinicDoctors(
  clinicId: string,
  signal?: AbortSignal,
): Promise<DoctorType[]> {
  const response = await api.get<ClinicDoctorsResponse>(
    "/doctor/clinic/" + clinicId,
    { signal: signal },
  );
  return response.data.data;
}
