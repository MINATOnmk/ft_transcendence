import { setSeederFactory } from "typeorm-extension";
import { User } from "../users/entities/user.entity.js";
import { Faker } from "@faker-js/faker";
import { UserRole } from "../auth/enums/role.enum.js";
import * as bcrypt from "bcrypt";
import { NotFoundException } from "@nestjs/common";

const hashedPassword = bcrypt.hashSync("Password123!", 10);

export const UserFactory = setSeederFactory(
  User,
  (faker: Faker | undefined) => {
    if (!faker) throw new NotFoundException("faker is undefined!");
    const user = new User();
    user.email = faker.internet.email().toLowerCase();
    user.password = hashedPassword;
    user.role = faker.helpers.arrayElement(Object.values(UserRole));
    return user;
  },
);
