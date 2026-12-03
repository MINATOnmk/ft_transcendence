import { setSeederFactory } from "typeorm-extension";
import { PatientEntity } from "../patient/entities/patient.entity.js";
import { faker } from "@faker-js/faker";

export enum Gender {
  MALE = "male",
  FEMALE = "female",
}

export const patientFactory = setSeederFactory(PatientEntity, () => {
  const patient = new PatientEntity();

  patient.user_id = faker.string.uuid();
  patient.firstName = faker.person.firstName();
  patient.lastName = faker.person.lastName();
  patient.phone = faker.phone.number({ style: "international" });
  patient.cin =
    faker.string.alpha({ length: 2, casing: "upper" }) +
    faker.number.int({ min: 1000, max: 10000 });
  //   patient.dateOfBirth = faker.date.birthdate();
  patient.gender = faker.helpers.arrayElement(Object.values(Gender));
  patient.address = faker.location.city() + " . " + faker.location.street();
  patient.emergencyContactPhone = faker.phone.number({
    style: "international",
  });
  patient.photo_url = faker.image.avatar();

  return patient;
});
