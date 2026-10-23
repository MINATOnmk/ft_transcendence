import { DataSource } from "typeorm";
import { Seeder, SeederFactoryManager } from "typeorm-extension";
import { User } from "../users/entities/user.entity.js";
import { UserRole } from "../auth/enums/role.enum.js";

export class MainSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    // const UserRepo = dataSource.getRepository(User);

    const userFactory = factoryManager.get(User);

    await userFactory.save({
      email: "admin@clinic.com",
      role: UserRole.SUPER_ADMIN,
    });

    await userFactory.save({
      email: "doctor@clinic.com",
      role: UserRole.DOCTOR,
    });

    await userFactory.saveMany(50);
  }
};
