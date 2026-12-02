import { setSeederFactory } from "typeorm-extension";
import { Reception } from "../reception/entities/reception.entity.js";
import { faker } from "@faker-js/faker";

export const receptionFactory = setSeederFactory(Reception, () => {
  const reception = new Reception();

  reception.user_id = faker.string.uuid();
  reception.clinic_id = faker.string.uuid();
  reception.first_name = faker.person.firstName();
  reception.last_name = faker.person.lastName();
  reception.phone = faker.phone.number({ style: "international" });
  reception.cin =
    faker.string.alpha({ length: 2, casing: "upper" }) +
    faker.number.int({ min: 1000, max: 10000 });
  reception.photo_url = faker.image.avatar();
  reception.is_active = faker.helpers.arrayElement([true, false]);

  return reception;
});
