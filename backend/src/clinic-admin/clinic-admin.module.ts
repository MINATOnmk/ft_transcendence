import { Module } from "@nestjs/common";
import { ClinicAdminService } from "./clinic-admin.service.js";
import { ClinicAdminController } from "./clinic-admin.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ClinicAdmin } from "./entities/clinic-admin.entity.js";
import { UsersModule } from "../users/users.module.js";

@Module({
  imports: [TypeOrmModule.forFeature([ClinicAdmin]), UsersModule],
  controllers: [ClinicAdminController],
  providers: [ClinicAdminService],
  exports: [ClinicAdminService],
})
export class ClinicAdminModule {}
