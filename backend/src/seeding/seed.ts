import { DataSource, DataSourceOptions } from "typeorm";
import { runSeeders, SeederOptions } from "typeorm-extension";
import { getDbConfig } from "../dbConfig.js";
import { MainSeeder } from "./main.seeder.js";
import { ConfigService } from "@nestjs/config";
import { UserFactory } from './user.factory.js';
import { ClinicAdminFactory } from './clinic-admin.factory.js';
import { DoctorFactory } from './doctor.factory.js';
import { receptionFactory } from './reception.factory.js';
import { patientFactory } from './patient.factory.js';
import { clinicFactory } from './clinic.factory.js';
import { WHClinicFactory, WHEmplyeeFactory } from './woringHours.factory.js';
import { medicalFactory } from './patientMedical.factory.js';
import { slotFactory } from "./slot.factory.js";
import { bookingFactory } from "./booking.factory.js";
import { SuperUserFactory } from "./super-user.factory.js";

const config = new ConfigService();

const dbConfigg = getDbConfig(config);

const seedOption: DataSourceOptions & SeederOptions = {
    ...dbConfigg,
    factories: [UserFactory, ClinicAdminFactory, DoctorFactory, receptionFactory, patientFactory, clinicFactory, WHClinicFactory, WHEmplyeeFactory, medicalFactory, slotFactory, bookingFactory, SuperUserFactory],
    seeds: [MainSeeder],
};

const dataSource = new DataSource(seedOption);
dataSource.initialize().then(async () => {
    console.log("Seeding start!!!!");
    console.log('\x1b[1m\x1b[32m start seeding \x1b[0m');
    await dataSource.synchronize(true);
    await runSeeders(dataSource);
    await dataSource.destroy();
    console.log('\x1b[1m\x1b[32m seeding completed \x1b[0m');
    process.exit(1);
});
