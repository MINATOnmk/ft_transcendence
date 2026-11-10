import { Module } from "@nestjs/common";
import { ReceptionService } from "./reception.service.js";
import { ReceptionController } from "./reception.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Reception } from "./entities/reception.entity.js";
import { ClinicModule } from "../clinic/clinic.module.js";
import { UsersModule } from "../users/users.module.js";

@Module({
  imports: [TypeOrmModule.forFeature([Reception]), ClinicModule, UsersModule],
  controllers: [ReceptionController],
  providers: [ReceptionService],
  exports : [ReceptionService]
})
export class ReceptionModule {}
