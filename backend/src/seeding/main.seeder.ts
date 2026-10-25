import { DataSource } from "typeorm";
import { Seeder, SeederFactoryManager } from "typeorm-extension";
import { User } from "../users/entities/user.entity.js";
import { UserRole } from "../auth/enums/role.enum.js";
import { ClinicAdmin } from "../clinic-admin/entities/clinic-admin.entity.js";
import { Doctor } from "../doctor/entities/doctor.entity.js";
import { Reception } from "../reception/entities/reception.entity.js";
import { Patient } from "../patient/entities/patient.entity.js";
import { Clinic } from "../clinic/entities/clinic.entity.js";

export class MainSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    // const UserRepo = dataSource.getRepository(User);

    const userFactory = factoryManager.get(User);
    const clinicAdminFactory = factoryManager.get(ClinicAdmin);
    const doctorFactory = factoryManager.get(Doctor);
    const receptionFactory = factoryManager.get(Reception);
    const patientFactory = factoryManager.get(Patient);
    const clinicFactory = factoryManager.get(Clinic);

    // await userFactory.save({
    //   email: "admin@clinic.com",
    //   role: UserRole.SUPER_ADMIN,
    // });

    // await userFactory.save({
    //   email: "doctor@clinic.com",
    //   role: UserRole.DOCTOR,
    // });

    // await userFactory.save({
    //   email: "reception@clinic.com",
    //   role: UserRole.RECEPTION_EMPLOYEE,
    // });

    // await userFactory.save({
    //   email: "patient@clinic.com",
    //   role: UserRole.PATIENT,
    // });

    // * clinicAdmin
    const clinicAdminUsers = await userFactory.saveMany(20, {
      role: UserRole.CLINIC_ADMIN,
    });

    for (const user of clinicAdminUsers) {
      const clinicadmin = await clinicAdminFactory.save({ user_id: user.id });

      const clinic = await clinicFactory.save({
        Clinic_Admin_id: clinicadmin.id,
      });

      // * doctor
      const doctorUsers = await userFactory.saveMany(2, {
        role: UserRole.DOCTOR,
      });
      for (const user of doctorUsers) {
        await doctorFactory.save({ user_id: user.id, clinic_id: clinic.id });
      }

      // * reception
      const receptionUser = await userFactory.save({
        role: UserRole.RECEPTION_EMPLOYEE,
      });
      const reception = await receptionFactory.save({ user_id: receptionUser.id, clinic_id: clinic.id });

    }


    // * patient
    const patientUsers = await userFactory.saveMany(50, {
      role: UserRole.PATIENT,
    });
    for (const user of patientUsers) {
      await patientFactory.save({ user_id: user.id });
    }

    // const clinicAdmins = await Promise.all(async () => {
    //     Array(10).fill("").map(async () => {
    //         const clinicAdmin = await clinicAdminFactory.make({
    //             user_id: faker.helpers.arrayElement(users),
    //         })
    //         return clinicAdmin;
    //     })
    // })

    // const clinicAdminRepo = dataSource.getRepository(ClinicAdmin);
    // await clinicAdminRepo.save(clinicAdmins);
  }
}
