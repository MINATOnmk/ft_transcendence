import { DataSource } from "typeorm";
import { Seeder, SeederFactoryManager } from "typeorm-extension";
import { User } from "../users/entities/user.entity.js";
import { UserRole } from "../common/enums/role.enum.js";
import { ClinicAdmin } from "../clinic-admin/entities/clinic-admin.entity.js";
import { Doctor } from "../doctor/entities/doctor.entity.js";
import { Reception } from "../reception/entities/reception.entity.js";
import { PatientEntity } from "../patient/entities/patient.entity.js";
import { Clinic } from "../clinic/entities/clinic.entity.js";
import { WorkingHourClinic } from "../working-hours/entities/working-hour-clinic.entity.js";
import { WorkingHourEmployee } from "../working-hours/entities/working-hour-employee.entity.js";
import { Cities } from "../clinic/entities/cities.entity.js";
import { Specialties } from "../specialties/entities/specialty.entity.js";
import { moroccanCities } from "./cities.factory.js";
import { doctorSpecialities } from "./specialities.factory.js";
import { MedicalEntity } from "../patient-medical/entities/medical.entity.js";
import { faker } from "@faker-js/faker";

export class MainSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    const userFactory = factoryManager.get(User);
    const clinicAdminFactory = factoryManager.get(ClinicAdmin);
    const doctorFactory = factoryManager.get(Doctor);
    const receptionFactory = factoryManager.get(Reception);
    const patientFactory = factoryManager.get(PatientEntity);
    const clinicFactory = factoryManager.get(Clinic);
    const WHClinicFactory = factoryManager.get(WorkingHourClinic);
    const WHEmplyeeFactory = factoryManager.get(WorkingHourEmployee);
    const citiesFactoy = factoryManager.get(Cities);
    const specialtiesFactoy = factoryManager.get(Specialties);
    const medicalFactory = factoryManager.get(MedicalEntity);

    // * Cities
    const cities: Cities[] = [];
    for (const city of moroccanCities) {
      cities.push(
        await citiesFactoy.save({
          name: city,
        }),
      );
    }

    // * specialties
    const specialties: Specialties[] = [];
    for (const specialty of doctorSpecialities) {
      specialties.push(
        await specialtiesFactoy.save({
          name: specialty,
        }),
      );
    }

    // * clinicAdmin
    const clinicAdminUsers = await userFactory.saveMany(20, {
      role: UserRole.CLINIC_ADMIN,
    });

    for (const user of clinicAdminUsers) {
      const clinicadmin = await clinicAdminFactory.save({ user_id: user.id });

      const clinicSpecialties = faker.helpers.arrayElements(specialties, {
        min: 1,
        max: 4,
      });

      const clinic = await clinicFactory.save({
        clinic_Admin_id: clinicadmin.id,
        city_id: faker.helpers.arrayElement(cities).id,
        specialties: clinicSpecialties,
      });

      await WHClinicFactory.saveMany(5, { clinic_id: clinic.id });

      // * doctor
      const doctorUsers = await userFactory.saveMany(2, {
        role: UserRole.DOCTOR,
      });
      for (const user of doctorUsers) {
        const doctor = await doctorFactory.save({
          user_id: user.id,
          clinic_id: clinic.id,
          specialty_id: faker.helpers.arrayElement(clinicSpecialties).id,
        });
        await WHEmplyeeFactory.saveMany(3, {
          clinic_id: clinic.id,
          user_id: doctor.user_id,
        });
      }

      // * reception
      const receptionUser = await userFactory.save({
        role: UserRole.RECEPTION_EMPLOYEE,
      });
      const reception = await receptionFactory.save({
        user_id: receptionUser.id,
        clinic_id: clinic.id,
      });
      await WHEmplyeeFactory.saveMany(4, {
        clinic_id: clinic.id,
        user_id: reception.user_id,
      });
    }

    // * patient
    const patientUsers = await userFactory.saveMany(50, {
      role: UserRole.PATIENT,
    });
    for (const user of patientUsers) {
      const patient = await patientFactory.save({ user_id: user.id });
      await medicalFactory.save({ patient_id: patient.id });
    }

    // * ---- custom user for testing
    // * clinicAdmin
    const user = await userFactory.save({
      email: "admin@gmail.com",
      role: UserRole.CLINIC_ADMIN,
    });
    const admin = await clinicAdminFactory.save({
      user_id: user.id,
      first_name: "adminF",
      last_name: "adminL",
    });
    admin.user = user;
    console.log(admin);

    // * superUser
    const SuperUserUsers = await userFactory.save({
      email: "superuser@gmail.com",
      role: UserRole.SUPER_ADMIN,
    });
    console.log(SuperUserUsers);

    // * Casablanca clinic
    const casablanca = cities.find((c) => c.name === "Casablanca") ?? cities[0];

    const casaAdminUsers = await userFactory.saveMany(10, {
      role: UserRole.CLINIC_ADMIN,
    });

    for (const adminUser of casaAdminUsers) {
      const casaAdmin = await clinicAdminFactory.save({
        user_id: adminUser.id,
      });

      const casaSpecialties = faker.helpers.arrayElements(specialties, {
        min: 1,
        max: 4,
      });

      const casaClinic = await clinicFactory.save({
        clinic_Admin_id: casaAdmin.id,
        city_id: casablanca.id, // fixed city instead of random
        specialties: casaSpecialties,
      });

      await WHClinicFactory.saveMany(5, { clinic_id: casaClinic.id });

      // doctors
      const casaDoctorUsers = await userFactory.saveMany(2, {
        role: UserRole.DOCTOR,
      });
      for (const doctorUser of casaDoctorUsers) {
        const doctor = await doctorFactory.save({
          user_id: doctorUser.id,
          clinic_id: casaClinic.id,
          specialty_id: faker.helpers.arrayElement(casaSpecialties).id,
        });
        await WHEmplyeeFactory.saveMany(3, {
          clinic_id: casaClinic.id,
          user_id: doctor.user_id,
        });
      }

      // reception
      const casaReceptionUser = await userFactory.save({
        role: UserRole.RECEPTION_EMPLOYEE,
      });
      const casaReception = await receptionFactory.save({
        user_id: casaReceptionUser.id,
        clinic_id: casaClinic.id,
      });
      await WHEmplyeeFactory.saveMany(4, {
        clinic_id: casaClinic.id,
        user_id: casaReception.user_id,
      });
    }
  }
}
