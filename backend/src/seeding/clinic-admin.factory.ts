import { setSeederFactory } from "typeorm-extension";
import { faker } from "@faker-js/faker";
import { NotFoundException } from "@nestjs/common";
import { ClinicAdmin } from "../clinic-admin/entities/clinic-admin.entity.js";

enum register_status {
  PENDING = "pending_registration",
  FINISH = "finish_registration",
}

export const ClinicAdminFactory = setSeederFactory(ClinicAdmin, () => {
  const clinicAdmin = new ClinicAdmin();

  // clinicAdmin.user_id  = faker.internet.email().toLowerCase();;
  clinicAdmin.first_name = faker.person.firstName();
  clinicAdmin.last_name = faker.person.firstName();
  clinicAdmin.phone = faker.phone.number({ style: "mobile" });
  clinicAdmin.cin =
    faker.string.alpha({ length: 2, casing: "upper" }) +
    faker.helpers.rangeToNumber({ min: 1000, max: 10000 }).toString();
  clinicAdmin.photo_url = faker.image.url();
  clinicAdmin.status = register_status.PENDING;

  return clinicAdmin;
});
