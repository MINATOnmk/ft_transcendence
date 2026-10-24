import { setSeederFactory } from "typeorm-extension";
import { User } from "../users/entities/user.entity.js";
import { Faker } from "@faker-js/faker";
import { UserRole } from "../auth/enums/role.enum.js";
// import * as bcrypt from "bcrypt";
import { NotFoundException } from "@nestjs/common";
import { Doctor } from "../doctor/entities/doctor.entity.js";

// const hashedPassword = bcrypt.hashSync("Password123!", 10);

export const DoctorFactory = setSeederFactory(
  Doctor,
  (faker: Faker | undefined) => {
    if (!faker) throw new NotFoundException("faker is undefined!");
    const doctor = new Doctor();

    doctor.user_id  = faker.internet.email().toLowerCase();;
    doctor.specialty_id = faker.string.uuid(); // entities not creater yet
    doctor.clinic_id = faker.string.uuid();
    doctor.first_name = faker.person.firstName();
    doctor.last_name = faker.person.firstName();
    doctor.phone = faker.phone.number({ style : "mobile" });
    doctor.cin = 'BA' + faker.helpers.rangeToNumber({min: 1000, max: 10000}).toString();
    doctor.bio = faker.person.bio();
    doctor.photo_url = faker.internet.httpMethod();
    doctor.is_active = true;
    
    return doctor;
  },
);
