import { setSeederFactory } from "typeorm-extension";
import { faker } from "@faker-js/faker";
import { User } from "../users/entities/user.entity.js";
import { UserRole } from "../common/enums/role.enum.js";
import * as bcrypt from "bcrypt";
import * as argon2 from 'argon2';



export const UserFactory = setSeederFactory(User, async () => {
  const user = new User();
//   const hashedPassword = argon2.hash("Password123!");
  user.email = faker.internet.email().toLowerCase();
  user.password = await argon2.hash("Password123!");;
  user.role = faker.helpers.arrayElement(Object.values(UserRole));
  return user;
});