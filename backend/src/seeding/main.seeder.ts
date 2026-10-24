import { DataSource } from "typeorm";
import { Seeder, SeederFactoryManager } from "typeorm-extension";
import { User } from "../users/entities/user.entity.js";
import { UserRole } from "../auth/enums/role.enum.js";
import { ClinicAdmin } from "../clinic-admin/entities/clinic-admin.entity.js";

export class MainSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    // const UserRepo = dataSource.getRepository(User);

    const userFactory = factoryManager.get(User);
    const clinicAdminFactory = factoryManager.get(ClinicAdmin);

    await userFactory.save({
      email: "admin@clinic.com",
      role: UserRole.SUPER_ADMIN,
    });

    await userFactory.save({
      email: "doctor@clinic.com",
      role: UserRole.DOCTOR,
    });

    const clinicAdminUsers = await userFactory.saveMany(10, {
      role: UserRole.CLINIC_ADMIN,
    });

    for (const user of clinicAdminUsers) {
      await clinicAdminFactory.save({ user_id: user.id });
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
};
