import { setSeederFactory } from "typeorm-extension";
import { WorkingHourClinic } from "../working-hours/entities/working-hour-clinic.entity.js";
import { WorkingHourEmployee } from "../working-hours/entities/working-hour-employee.entity.js";
import { faker } from "@faker-js/faker";

enum weekDays {
    MONDAY="Monday",
    TUESDAY="Tuesday",
    WEDNESDAY="Wednesday",
    THURSDAY="Thursday",
    FRIDAY="Friday",
    SATURDAY="Saturday",
    SUNDAY="Sunday",
}

type hourString = `${string}:${string}`;

export const WHClinicFactory = setSeederFactory(WorkingHourClinic, () => {
  const whClinic = new WorkingHourClinic();

//   whClinic.clinic_id = faker.string.uuid();
  whClinic.day_of_week = faker.helpers.arrayElement(Object.values(weekDays));
  whClinic.start_time = faker.number.int({ min: 0, max: 12 }).toString() + ":" + faker.number.int({ min: 0, max: 59 }).toString() as hourString;
  whClinic.end_time = faker.number.int({ min: 0, max: 12 }).toString() + ":" + faker.number.int({ min: 0, max: 59 }).toString() as hourString;
  whClinic.is_working = faker.helpers.arrayElement([ true, false ]);

  return whClinic;
});

export const WHEmplyeeFactory = setSeederFactory(WorkingHourEmployee, () => {
  const whEmplyee = new WorkingHourEmployee();

    // whEmplyee.clinic_id = faker.string.uuid();
    // whEmplyee.user_id = faker.string.uuid();
    whEmplyee.day_of_week = faker.helpers.arrayElement(Object.values(weekDays));
    whEmplyee.start_time = faker.number.int({ min: 0, max: 12 }).toString() + ":" + faker.number.int({ min: 0, max: 59 }).toString() as hourString;
    whEmplyee.end_time = faker.number.int({ min: 0, max: 12 }).toString() + ":" + faker.number.int({ min: 0, max: 59 }).toString() as hourString;
    whEmplyee.is_working = faker.helpers.arrayElement([ true, false ]);

  return whEmplyee;
});
