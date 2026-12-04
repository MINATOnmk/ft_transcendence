import { setSeederFactory } from "typeorm-extension";
import { WorkingHourClinic } from "../working-hours/entities/working-hour-clinic.entity.js";
import { WorkingHourEmployee } from "../working-hours/entities/working-hour-employee.entity.js";

const workingDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

// MainSeeder creates five clinic days, three per doctor and four per receptionist.
// Cycling weekdays keeps each group distinct and within the clinic's working days.
let clinicDayIndex = 0;
let employeeDayIndex = 0;

export const WHClinicFactory = setSeederFactory(WorkingHourClinic, () => {
  const whClinic = new WorkingHourClinic();

  whClinic.day_of_week = workingDays[clinicDayIndex++ % workingDays.length];
  whClinic.start_time = "07:00";
  whClinic.end_time = "18:00";
  whClinic.is_working = true;

  return whClinic;
});

export const WHEmplyeeFactory = setSeederFactory(WorkingHourEmployee, () => {
  const whEmplyee = new WorkingHourEmployee();

  whEmplyee.day_of_week = workingDays[employeeDayIndex++ % workingDays.length];
  whEmplyee.start_time = "09:00";
  whEmplyee.end_time = "17:00";
  whEmplyee.is_working = true;

  return whEmplyee;
});
