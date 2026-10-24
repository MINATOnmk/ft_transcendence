import 'dotenv'
import { DataSourceOptions } from "typeorm";
import { runSeeders, SeederOptions } from "typeorm-extension";
import { getDbConfig } from "../dbConfig.js";
import { DataSource } from "typeorm/browser";
import { MainSeeder } from "./main.seeder.js";
import { ConfigService } from "@nestjs/config";

import path from "path";

const factoriesFilesPath = path.resolve(process.cwd(), "src/seeding/*.factory{.js}");
console.log(`---------- factories path: ${factoriesFilesPath}`);

const config = new ConfigService({
    //   isGlobal: true,
      envFilePath: path.resolve(process.cwd(), "../.env"),
    });

const dbConfigg = getDbConfig(config);

// const seedOption: DataSourceOptions & SeederOptions = {
//     ...dbConfigg,
//     factories: [factoriesFilesPath],
//     seeds: [MainSeeder],
// };

// const dataSource = new DataSource(seedOption);
// dataSource.initialize().then(async () => {
//     console.log("Seeding start!!!!");
//     await dataSource.synchronize(true);
//     await runSeeders(dataSource);
//     await dataSource.destroy();
//     console.log("Seeding done");
//     process.exit(1);
// });