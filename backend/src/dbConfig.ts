import { DataSourceOptions } from "typeorm";
import { Clinic } from "./clinic/entities/clinic.entity.js";
import { ClinicAdmin } from "./clinic-admin/entities/clinic-admin.entity.js";
import { Doctor } from "./doctor/entities/doctor.entity.js";
import { Reception } from "./reception/entities/reception.entity.js";
import { WorkingHourClinic } from "./working-hours/entities/working-hour-clinic.entity.js";
import { WorkingHourEmployee } from "./working-hours/entities/working-hour-employee.entity.js";
import { User } from "./users/entities/user.entity.js";
import { PatientEntity } from "./patient/entities/patient.entity.js";
import { PasswordResetToken } from "./auth/entities/password-reset-token.entity.js";
import { SuperUser } from "./super-users/entities/super-user.entity.js";
import { Session } from "./session/entities/session.entity.js";
import { ConfigService } from "@nestjs/config";
import path from "path";
import { Cities } from "./clinic/entities/cities.entity.js";
import { Specialties } from "./specialties/entities/specialty.entity.js";
import { MedicalEntity } from "./patient-medical/entities/medical.entity.js";
import { Chat } from "./chat/entities/chat.entity.js";
import { Message } from "./chat/entities/message.entity.js";
import { Booking } from "./booking/entities/booking.entity.js";
import { Slot } from "./slots/entities/slot.entity.js";

// export const DbConfig: DataSourceOptions = {
//     type: "postgres",
//     host: configService.get<string>("DATABASE_HOST"),
//     port: configService.get<number>("DATABASE_PORT", 5432),
//     username: configService.get<string>("DATABASE_USER"),
//     password: configService.get<string>("DATABASE_PASSWORD"),
//     database: configService.get<string>("DATABASE_NAME"),
//     entities: [Clinic, ClinicAdmin, Doctor, Reception, WorkingHourClinic, WorkingHourEmployee, User, Session, Patient, SuperUser, PasswordResetToken],
//     entities: [__dirname + '/**/*/entities{.ts,.js}'],
//     // autoLoadEntities: true,
//     synchronize: true,
// }

export const getDbConfig = (config: ConfigService): DataSourceOptions => {
//   const entitiesFilesPath = path.resolve(
//     process.cwd(),
//     "src/*/entities/*.entity{.js}",
//   );
//   console.log(`---------- entities path: ${entitiesFilesPath}`);
  console.log(`
        {
            ${path.resolve(process.cwd(), "../.env")}
            ${config.get<string>("DATABASE_HOST")},
            ${config.get<number>("DATABASE_PORT", 5432)},
            ${config.get<string>("DATABASE_USER")},
            ${config.get<string>("DATABASE_PASSWORD")},
            ${config.get<string>("DATABASE_NAME")}
            ${config.get<string>("JWT_SECRET")}
        }`);
  return {
    type: "postgres",
    host: config.get<string>("DATABASE_HOST"),
    port: config.get<number>("DATABASE_PORT", 5432),
    username: config.get<string>("DATABASE_USER"),
    password: config.get<string>("DATABASE_PASSWORD"),
    database: config.get<string>("DATABASE_NAME"),

    entities: [
      Clinic,
      Cities,
      ClinicAdmin,
      Doctor,
      Reception,
      WorkingHourClinic,
      WorkingHourEmployee,
      User,
      Session,
      PatientEntity,
      Chat,
      Message,
      MedicalEntity,
      SuperUser,
      PasswordResetToken,
      Specialties,
      Slot,
      Booking,
    ],
    // entities: [entitiesFilesPath], 
    synchronize: true,
  }; 
};
