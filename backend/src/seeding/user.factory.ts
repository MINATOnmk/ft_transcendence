import { setSeederFactory } from "typeorm-extension";
import { faker } from "@faker-js/faker";
import { User } from "../users/entities/user.entity.js";
import { UserRole } from "../common/enums/role.enum.js";
import * as bcrypt from "bcrypt";

const hashedPassword = bcrypt.hashSync("Password123!", 10);

export const UserFactory = setSeederFactory(User, () => {
  const user = new User();
  user.email = faker.internet.email().toLowerCase();
  user.password = hashedPassword;
  user.role = faker.helpers.arrayElement(Object.values(UserRole));
  return user;
});