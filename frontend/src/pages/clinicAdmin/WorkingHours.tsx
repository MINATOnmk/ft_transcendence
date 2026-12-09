import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { LuSave } from "react-icons/lu";
import api from "@/APIs/api";
import { useAuth } from "@/context/useAuth";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { DashTitle } from "@/components/custom-ui/DashTitle";
import {
  UserRole,
  weekDays,
  type DoctorType,
  type ReceptionType,
  type WorkingHourClinic,
  type WorkingHourEmployee,
} from "@/types/UsersTypes";

type Employee = DoctorType | ReceptionType;

interface EmployeeSchedule {
  user_id: string;
  workingHours: WorkingHourEmployee[];
}

const DAYS = [
  weekDays.MONDAY,
  weekDays.TUESDAY,
  weekDays.WEDNESDAY,
  weekDays.THURSDAY,
  weekDays.FRIDAY,
  weekDays.SATURDAY,
  weekDays.SUNDAY,
];

const PAGE_DESCRIPTION =
  "Set when the clinic is open and when each employee works. Patients can only book inside these hours.";

function isWorkingDay(value: unknown) {
  return String(value) === "true";
}

function shortName(name: string) {
  if (name.length > 20) {
    return name.slice(0, 17) + "...";
  }
  return name;
}

function showError(message: string, error: unknown) {
  if (axios.isAxiosError(error) && error.response) {
    toast.error(message + ": " + error.response.data.message);
  } else {
    toast.error(message);
  }
}

function buildClinicWeek(
  rows: WorkingHourClinic[],
  clinicId: string,
): WorkingHourClinic[] {
  const week: WorkingHourClinic[] = [];

  for (const day of DAYS) {
    const row = rows.find((r) => r.day_of_week === day);

    week.push({
      id: row ? row.id : "",
      clinic_id: clinicId,
      day_of_week: day,
      start_time: row ? row.start_time : "00:00",
      end_time: row ? row.end_time : "00:01",
      is_working: row ? isWorkingDay(row.is_working) : false,
      created_at: row ? row.created_at : new Date(),
      updated_at: row ? row.updated_at : new Date(),
    });
  }

  return week;
}

function buildEmployeeWeek(
  rows: WorkingHourEmployee[],
  clinicId: string,
  userId: string,
): WorkingHourEmployee[] {
  const week: WorkingHourEmployee[] = [];

  for (const day of DAYS) {
    const row = rows.find((r) => r.day_of_week === day);

    week.push({
      id: row ? row.id : "",
      clinic_id: clinicId,
      user_id: userId,
      day_of_week: day,
      start_time: row ? row.start_time : "00:00",
      end_time: row ? row.end_time : "00:01",
      is_working: row ? isWorkingDay(row.is_working) : false,
      created_at: row ? row.created_at : new Date(),
      updated_at: row ? row.updated_at : new Date(),
    });
  }

  return week;
}

interface DayRowProps {
  switchId: string;
  day: weekDays;
  isWorking: boolean;
  startTime: string;
  endTime: string;
  saving: boolean;
  onToggle: (checked: boolean) => void;
  onStartChange: (value: string) => void;
  onEndChange: (value: string) => void;
  onSave: () => void;
}

function DayRow(props: DayRowProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 px-3 py-3 hover:bg-slate-50 sm:flex-nowrap sm:px-6">
      <div className="flex items-center gap-3 sm:w-36 sm:shrink-0">
        <Switch
          id={props.switchId}
          checked={props.isWorking}
          onCheckedChange={props.onToggle}
          className="cursor-pointer"
        />
        <Label
          htmlFor={props.switchId}
          className="cursor-pointer text-sm font-bold text-slate-900"
        >
          {props.day}
        </Label>
      </div>

      <Button
        className="btnPrimary order-2 ml-auto sm:order-3"
        disabled={props.saving}
        onClick={props.onSave}
      >
        {props.saving ? <Spinner /> : <LuSave />}
        <span className="hidden sm:inline">{props.saving ? "Saving..." : "Save"}</span>
      </Button>

      {props.isWorking ? (
        <div className="order-3 flex w-full min-w-0 items-center gap-2 sm:order-2 sm:w-auto sm:flex-1">
          <Input
            type="time"
            value={props.startTime}
            onChange={(e) => props.onStartChange(e.target.value)}
            className="h-9.5 min-w-0 flex-1 rounded-xl bg-[#F5F8FF] text-[13px]"
          />
          <span className="text-xs text-slate-400">to</span>
          <Input
            type="time"
            value={props.endTime}
            onChange={(e) => props.onEndChange(e.target.value)}
            className="h-9.5 min-w-0 flex-1 rounded-xl bg-[#F5F8FF] text-[13px]"
          />
        </div>
      ) : (
        <span className="order-3 w-full text-xs font-bold text-red-400 sm:order-2 sm:w-auto sm:flex-1">
          Closed
        </span>
      )}
    </div>
  );
}

export default function WorkingHours() {
  const { profile, setProfile } = useAuth();

  let clinic = null;
  if (profile && "clinic" in profile && profile.clinic) {
    clinic = profile.clinic;
  }
  const clinicId = clinic ? clinic.id : "";

  const [saving, setSaving] = useState(false);
  const [clinicWeek, setClinicWeek] = useState<WorkingHourClinic[]>([]);
  const [doctors, setDoctors] = useState<DoctorType[]>([]);
  const [receptions, setReceptions] = useState<ReceptionType[]>([]);
  const [allSchedules, setAllSchedules] = useState<EmployeeSchedule[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [employeeWeek, setEmployeeWeek] = useState<WorkingHourEmployee[]>([]);

  const employees: Employee[] = [...doctors, ...receptions];

  useEffect(() => {
    if (!clinicId) return;

    async function loadClinic() {
      try {
        const res = await api.get(`/clinic/${clinicId}`);
        const clinicData = { ...res.data.data };
        delete clinicData.doctors;
        delete clinicData.receptions;
        delete clinicData.created_by;
        setProfile((prev) => (prev ? { ...prev, clinic: clinicData } : prev));

        const doctorsRes = await api.get(`doctor/clinic/${clinicId}`);
        setDoctors(doctorsRes.data.data || []);

        const receptionsRes = await api.get(`reception/clinic/${clinicId}`);
        setReceptions(receptionsRes.data.data || []);
      } catch (error) {
        showError("Error fetching clinic data", error);
      }
    }

    async function loadSchedules() {
      try {
        const clinicRes = await api.get(`/working-hours/clinic/byClinic/${clinicId}`);
        setClinicWeek(buildClinicWeek(clinicRes.data.data || [], clinicId));

        const employeesRes = await api.get(`/working-hours/employee/clinic/${clinicId}`);
        setAllSchedules(employeesRes.data.data || []);
      } catch (error) {
        showError("Error fetching schedules", error);
      }
    }

    loadClinic();
    loadSchedules();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  async function selectEmployee(employee: Employee) {
    setSelectedEmployee(employee);
    setEmployeeWeek(buildEmployeeWeek([], clinicId, employee.user_id));

    try {
      const res = await api.get(`/working-hours/employee/ByEmpoyee/${employee.user_id}`);
      setEmployeeWeek(buildEmployeeWeek(res.data.data || [], clinicId, employee.user_id));
    } catch (error) {
      showError("Error fetching working hours for " + employee.first_name, error);
    }
  }

  function changeClinicDay(day: weekDays, changes: Partial<WorkingHourClinic>) {
    const newWeek = clinicWeek.map((d) => (d.day_of_week === day ? { ...d, ...changes } : d));
    setClinicWeek(newWeek);
  }

  function changeEmployeeDay(day: weekDays, changes: Partial<WorkingHourEmployee>) {
    const newWeek = employeeWeek.map((d) => (d.day_of_week === day ? { ...d, ...changes } : d));
    setEmployeeWeek(newWeek);
  }

  async function saveClinicDay(day: WorkingHourClinic) {
    if (day.is_working && day.end_time <= day.start_time) {
      toast.error("End time must be after start time.");
      return;
    }

    const body = {
      clinic_id: day.clinic_id,
      day_of_week: day.day_of_week,
      start_time: day.start_time,
      end_time: day.end_time,
      is_working: day.is_working,
    };

    setSaving(true);
    try {
      if (day.id) {
        await api.patch(`/working-hours/clinic/${day.id}`, body);
        toast.success(`Working hours for ${day.day_of_week} updated.`);
      } else {
        const res = await api.post(`/working-hours/clinic/`, body);
        changeClinicDay(day.day_of_week, { id: res.data.data.id });
        toast.success(`Working hours for ${day.day_of_week} saved.`);
      }
    } catch (error) {
      showError(`Error saving working hours for ${day.day_of_week}`, error);
    }
    setSaving(false);
  }

  async function saveEmployeeDay(day: WorkingHourEmployee) {
    if (day.is_working) {
      const clinicDay = clinicWeek.find((d) => d.day_of_week === day.day_of_week);

      if (!clinicDay || !clinicDay.is_working) {
        toast.error(`Clinic not working for ${day.day_of_week}.`);
        return;
      }
      if (day.end_time <= day.start_time) {
        toast.error("End time must be after start time.");
        return;
      }
      if (day.start_time < clinicDay.start_time || day.end_time > clinicDay.end_time) {
        toast.error(
          `Employee hours must be within clinic hours: ${clinicDay.start_time} - ${clinicDay.end_time}.`,
        );
        return;
      }
    }

    const body = {
      clinic_id: day.clinic_id,
      user_id: day.user_id,
      day_of_week: day.day_of_week,
      start_time: day.start_time,
      end_time: day.end_time,
      is_working: day.is_working,
    };

    setSaving(true);
    try {
      if (day.id) {
        await api.patch(`/working-hours/employee/${day.id}`, body);
        toast.success(`Working hours for ${day.day_of_week} updated.`);
      } else {
        const res = await api.post(`/working-hours/employee/`, body);
        changeEmployeeDay(day.day_of_week, { id: res.data.data.id });
        toast.success(`Working hours for ${day.day_of_week} saved.`);
      }
    } catch (error) {
      showError(`Error saving working hours for ${day.day_of_week}`, error);
    }
    setSaving(false);
  }

  if (!clinic) {
    return (
      <>
        <DashTitle subtitle="shift" title="working hours" Description={PAGE_DESCRIPTION} />
        <div className="flex flex-col items-center gap-5">
          <h2 className="mt-12 text-xl font-bold text-slate-900">
            You don't have a clinic yet.
          </h2>
          <p className="text-sm text-gray-500">
            Please create a clinic to manage your staff and working hours.
          </p>
          <Link
            to="/dashboard/clinic-admin/clinic"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            Create a clinic
          </Link>
        </div>
      </>
    );
  }

  const clinicName = "name" in clinic ? clinic.name : "Unknown Clinic";

  return (
    <>
      <DashTitle subtitle="shift" title="working hours" Description={PAGE_DESCRIPTION} />

      <div className="-mt-12 flex flex-col gap-10 px-6 pb-18 md:px-12">
        <Card className="globale-card-style">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-slate-900">
              Clinic <span className="text-(--primary-color)">schedules</span>
            </CardTitle>
            <CardDescription>
              See when the clinic is open and closed. Patients can only book inside
              these hours.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-y-2 border-slate-200">
                  <TableHead>EMPLOYEE</TableHead>
                  {DAYS.map((day) => (
                    <TableHead key={day}>{day.slice(0, 3).toUpperCase()}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>

              <TableBody>
                <TableRow>
                  <TableCell className="font-bold capitalize">{shortName(clinicName)}</TableCell>
                  {clinicWeek.map((day) => (
                    <TableCell key={day.day_of_week}>
                      {day.is_working ? (
                        <Badge className="w-full bg-slate-300 text-slate-700">
                          {day.start_time} - {day.end_time}
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="w-full">Day OFF</Badge>
                      )}
                    </TableCell>
                  ))}
                </TableRow>

                {employees.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center">
                      No employees in this clinic yet.
                    </TableCell>
                  </TableRow>
                )}

                {employees.map((employee) => {
                  const isDoctor = employee.user?.role === UserRole.DOCTOR;
                  const name = (isDoctor ? "Dr. " : "") + employee.first_name + " " + employee.last_name;
                  const badgeColor = isDoctor
                    ? "bg-blue-300 text-blue-700"
                    : "bg-green-300 text-green-700";

                  const schedule = allSchedules.find((s) => s.user_id === employee.user_id);
                  const hours = schedule ? schedule.workingHours : [];

                  return (
                    <TableRow key={employee.user_id}>
                      <TableCell className="font-bold capitalize">{shortName(name)}</TableCell>
                      {DAYS.map((dayName) => {
                        const day = hours.find((h) => h.day_of_week === dayName);
                        return (
                          <TableCell key={dayName}>
                            {day && isWorkingDay(day.is_working) ? (
                              <Badge className={"w-full " + badgeColor}>
                                {day.start_time} - {day.end_time}
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="w-full">Day OFF</Badge>
                            )}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="globale-card-style">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-slate-900">
              Week <span className="text-(--primary-color)">at a glance</span>
            </CardTitle>
            <CardDescription>
              Who works when. Amber cells fall outside the clinic's opening hours.
            </CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100 p-0">
            {clinicWeek.map((day) => (
              <DayRow
                key={day.day_of_week}
                switchId={"clinic-" + day.day_of_week}
                day={day.day_of_week}
                isWorking={day.is_working}
                startTime={day.start_time}
                endTime={day.end_time}
                saving={saving}
                onToggle={(checked) => changeClinicDay(day.day_of_week, { is_working: checked })}
                onStartChange={(value) => changeClinicDay(day.day_of_week, { start_time: value })}
                onEndChange={(value) => changeClinicDay(day.day_of_week, { end_time: value })}
                onSave={() => saveClinicDay(day)}
              />
            ))}
          </CardContent>
        </Card>

        <Card className="globale-card-style">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-slate-900">
              Employee <span className="text-(--primary-color)">schedules</span>
            </CardTitle>
            <CardDescription>
              Pick an employee to set their weekly hours. Doctors' hours decide which
              slots patients can book.
            </CardDescription>
          </CardHeader>

          <CardContent className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="flex flex-col gap-2">
              {employees.map((employee) => {
                const isDoctor = employee.user?.role === UserRole.DOCTOR;
                const isSelected = selectedEmployee?.id === employee.id;

                return (
                  <Card
                    key={employee.id}
                    onClick={() => selectEmployee(employee)}
                    className={
                      "cursor-pointer hover:border-blue-300 " +
                      (isSelected ? "border-blue-500 shadow-md" : "border-slate-200")
                    }
                  >
                    <CardContent className="flex items-center gap-4">
                      <Avatar size="lg" className="h-20 w-20">
                        <AvatarImage src={employee.photo_url} alt="Profile picture" />
                        <AvatarFallback>
                          {employee.first_name[0]} {employee.last_name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col gap-1.5">
                        <span className="font-medium text-slate-900">
                          {employee.first_name} {employee.last_name}{" "}
                          <Badge
                            variant="secondary"
                            className={isDoctor ? "bg-blue-200 text-blue-700" : "bg-green-200 text-green-700"}
                          >
                            {isDoctor ? "Doctor" : "Reception"}
                          </Badge>
                        </span>
                        <span className="text-sm text-slate-500">{employee.user?.email}</span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="lg:col-span-2">
              {!selectedEmployee && (
                <p className="flex h-full items-center justify-center text-sm text-gray-500">
                  Please select an employee to view their schedule.
                </p>
              )}

              {selectedEmployee && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-4">
                      <Avatar className="h-20 w-20">
                        <AvatarImage src={selectedEmployee.photo_url} alt="Profile picture" />
                        <AvatarFallback>
                          {selectedEmployee.first_name[0]} {selectedEmployee.last_name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-lg font-bold text-slate-900">
                          {selectedEmployee.first_name} {selectedEmployee.last_name}
                        </span>
                        <span className="text-sm text-slate-500">
                          {selectedEmployee.user?.email}
                        </span>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="divide-y divide-slate-100">
                    {employeeWeek.map((day) => (
                      <DayRow
                        key={day.day_of_week}
                        switchId={"employee-" + day.day_of_week}
                        day={day.day_of_week}
                        isWorking={day.is_working}
                        startTime={day.start_time}
                        endTime={day.end_time}
                        saving={saving}
                        onToggle={(checked) => changeEmployeeDay(day.day_of_week, { is_working: checked })}
                        onStartChange={(value) => changeEmployeeDay(day.day_of_week, { start_time: value })}
                        onEndChange={(value) => changeEmployeeDay(day.day_of_week, { end_time: value })}
                        onSave={() => saveEmployeeDay(day)}
                      />
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
