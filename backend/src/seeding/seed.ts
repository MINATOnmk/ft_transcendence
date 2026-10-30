import * as dotenv from 'dotenv'
import { DataSource, DataSourceOptions } from "typeorm";
import { runSeeders, SeederOptions } from "typeorm-extension";
import { getDbConfig } from "../dbConfig.js";
import { MainSeeder } from "./main.seeder.js";
import { ConfigService } from "@nestjs/config";
import path from "path";
import * as fs from 'fs';
import { UserFactory } from './user.factory.js';
import { ClinicAdminFactory } from './clinic-admin.factory.js';
import { DoctorFactory } from './doctor.factory.js';
import { receptionFactory } from './reception.factory.js';
import { patientFactory } from './patient.factory.js';
import { clinicFactory } from './clinic.factory.js';
import { WHClinicFactory, WHEmplyeeFactory } from './woringHours.factory.js';
import { MedicalEntity } from "../patient-medical/entities/medical.entity.js";
import { medicalFactory } from './patientMedical.factory.js';

// const files = fs.readdirSync('./');
// console.log(process.cwd(), files);

// process.chdir('..');

// const files1 = fs.readdirSync('./');
// console.log(process.cwd(), files1);

// const factoriesFilesPath = path.resolve(process.cwd(), "src/seeding/*.factory{.js}");
// console.log(`---------- factories path: ${factoriesFilesPath}`);

// const result = dotenv.config();

// console.log(result);
// if (result.error)
//     throw new NotAcceptableException(`can't read config file ${result.error}`);

// console.log(result.parsed);

const config = new ConfigService();

const dbConfigg = getDbConfig(config);

const seedOption: DataSourceOptions & SeederOptions = {
    ...dbConfigg,
    factories: [UserFactory, ClinicAdminFactory, DoctorFactory, receptionFactory, patientFactory, clinicFactory, WHClinicFactory, WHEmplyeeFactory, medicalFactory],
    seeds: [MainSeeder],
};

const dataSource = new DataSource(seedOption);
dataSource.initialize().then(async () => {
    console.log("Seeding start!!!!");
    await dataSource.synchronize(true);
    await runSeeders(dataSource);
    await dataSource.destroy();
    console.log("Seeding done");
    process.exit(1);
});
