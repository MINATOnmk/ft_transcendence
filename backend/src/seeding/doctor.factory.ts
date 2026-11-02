import { setSeederFactory } from "typeorm-extension";
import { faker } from "@faker-js/faker";
import { Doctor } from "../doctor/entities/doctor.entity.js";

export const DoctorFactory = setSeederFactory(Doctor, () => {
  const doctor = new Doctor();

  doctor.user_id = faker.string.uuid();
  //   doctor.specialty_id = faker.string.uuid();
  doctor.clinic_id = faker.string.uuid();
  doctor.first_name = faker.person.firstName();
  doctor.last_name = faker.person.firstName();
  doctor.phone = faker.phone.number({ style: "international" });
  doctor.cin =
    faker.string.alpha({ length: 2, casing: "upper" }) +
    faker.helpers.rangeToNumber({ min: 1000, max: 10000 }).toString();
  doctor.bio = faker.person.bio();
  doctor.photo_url = faker.image.url();
  doctor.is_active = true;

  return doctor;
});
