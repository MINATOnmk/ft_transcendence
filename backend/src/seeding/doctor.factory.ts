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
    faker.number.int({ min: 1000, max: 10000 });
  doctor.bio = faker.person.bio();
  doctor.language = faker.helpers
    .arrayElements(["English", "Arabic", "French"], { min: 1, max: 3 })
    .join("|");
  doctor.education = faker.helpers
    .arrayElement([
      "Doctor of Medicine",
      "Master of Clinical Medicine",
      "Board-certified specialist",
      "PhD in Medical Sciences",
    ]);
  doctor.about = faker.lorem.paragraphs({ min: 3, max: 6 });
  doctor.photo_url = faker.image.avatar();
  doctor.is_active = true;

  return doctor;
});
