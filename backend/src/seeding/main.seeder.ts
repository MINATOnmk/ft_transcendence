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
import { Slot } from "@/slots/entities/slot.entity.js";
import { Booking } from "@/booking/entities/booking.entity.js";
import { SuperUser } from "@/super-users/entities/super-user.entity.js";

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
    const slotFactory = factoryManager.get(Slot);
    const bookingFactory = factoryManager.get(Booking);
    const superUserFactory = factoryManager.get(SuperUser);

    const doctors: Doctor[] = [];
    const patients: PatientEntity[] = [];

    // * Cities
    console.log('\x1b[1m\x1b[33m   Creating cities... \x1b[0m');
    const cities: Cities[] = [];
    for (const city of moroccanCities) {
      cities.push(
        await citiesFactoy.save({
          name: city,
        }),
      );
    }
    console.log('\x1b[1m\x1b[32m   Cities created successfully \x1b[0m');


    // * specialties
    console.log('\x1b[1m\x1b[33m   Creating specialties... \x1b[0m');
    const specialties: Specialties[] = [];
    for (const specialty of doctorSpecialities) {
      specialties.push(
        await specialtiesFactoy.save({
          name: specialty,
        }),
      );
    }
    console.log('\x1b[1m\x1b[32m   Specialties created successfully \x1b[0m');

    // * clinicAdmin
    console.log('\x1b[1m\x1b[33m   Creating clinics... \x1b[0m');
    const clinicAdminUsers = await userFactory.saveMany(30, {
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
        doctors.push(doctor);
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
    console.log('\x1b[1m\x1b[32m   all clinics created successfully successfully \x1b[0m');

    // * patient
    console.log('\x1b[1m\x1b[33m   Creating patients... \x1b[0m');
    const patientUsers = await userFactory.saveMany(50, {
      role: UserRole.PATIENT,
    });
    for (const user of patientUsers) {
      const patient = await patientFactory.save({ user_id: user.id });
      await medicalFactory.save({ patient_id: patient.id });
        patients.push(patient);
    }
    console.log('\x1b[1m\x1b[32m   all patients created successfully successfully \x1b[0m');

    // * slots + bookings (past days, today and coming days)
    console.log('\x1b[1m\x1b[33m   Creating slots and bookings... \x1b[0m');
    const DAYS_BEFORE = 7; const DAYS_AFTER = 7;
    for (const doctor of doctors) {
        for (let offset = -DAYS_BEFORE; offset <= DAYS_AFTER; offset++) {
            const date = new Date(Date.now() + offset * 24 * 60 * 60 * 1000)
            .toISOString()
            .slice(0, 10);

            // 8 slots
            for (const hour of [8, 9, 10, 11, 12, 14, 16, 17]) {
                const slot = await slotFactory.save({
                    clinic_id: doctor.clinic_id,
                    doctor_id: doctor.id,
                    date,
                    start_time: `${String(hour).padStart(2, "0")}:00`,
                    end_time: `${String(hour).padStart(2, "0")}:30`,
                });

                if (faker.datatype.boolean()) {
                    const patient = faker.helpers.arrayElement(patients);
                    await bookingFactory.save({
                    slot_id: slot.id,
                    patient_id: patient.id,
                    created_by: patient.user_id,
                    });
                }
            }
        }
    }
    console.log('\x1b[1m\x1b[32m   all slots and bookings created successfully successfully \x1b[0m');

    // * ---- custom user for testing
    console.log('\x1b[1m\x1b[33m   Creating custom users for testing... \x1b[0m');
    // * clinicAdmin
    const user = await userFactory.save({
      email: "admin@gmail.com",
      role: UserRole.CLINIC_ADMIN,
    });
    await clinicAdminFactory.save({
      user_id: user.id,
      first_name: "adminF",
      last_name: "adminL",
    });
    console.log(`Clinic Admin: ${user.email} created successfully`);


    // * superUser
    const SuperUserUsers = await userFactory.save({
      email: "superuser@gmail.com",
      role: UserRole.SUPER_ADMIN,
    });

    // * ---- custom user for testing
    // * Casablanca clinic
    console.log('\x1b[1m\x1b[33m   Creating Casablanca clinics... \x1b[0m');
    const casablanca = cities.find((c) => c.name === "Casablanca") ?? cities[0];

    const casaAdminUsers = await userFactory.saveMany(5, {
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
        city_id: casablanca.id,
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
    console.log('\x1b[1m\x1b[32m   all casablanca clinics created successfully successfully \x1b[0m');

  }
}
