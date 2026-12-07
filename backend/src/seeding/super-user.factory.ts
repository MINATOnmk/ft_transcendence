import { setSeederFactory } from "typeorm-extension";
import { faker } from "@faker-js/faker";
import { SuperUser } from "@/super-users/entities/super-user.entity.js";



export const SuperUserFactory = setSeederFactory(SuperUser, async () => {
  const user = new SuperUser();
  user.lastName = faker.person.lastName();
  user.firstName = faker.person.firstName();
  user.photo_url = faker.image.avatar();
  return user;
});