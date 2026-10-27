import { setSeederFactory } from "typeorm-extension";
import { Clinic } from "../clinic/entities/clinic.entity.js";
import { faker } from "@faker-js/faker";

enum clinicStatus {
  ACTIVE = "active",
  CLOSED = "closed",
}

export const clinicFactory = setSeederFactory(Clinic, () => {
    const clinic = new Clinic();

    clinic.Clinic_Admin_id = faker.string.uuid();
    // clinic.branch_id = faker.string.uuid();
    clinic.name = faker.company.name();
    clinic.description = faker.person.bio();
    clinic.logo_url = faker.image.url();
    clinic.phone = faker.phone.number({ style: 'international' })
    clinic.city = faker.location.city();
    clinic.address = faker.location.postalAddress();
    clinic.latitude = faker.location.latitude();
    clinic.longitude = faker.location.longitude();
    clinic.website = faker.internet.url();
    clinic.status = faker.helpers.arrayElement(Object.values(clinicStatus));

    return clinic;
})