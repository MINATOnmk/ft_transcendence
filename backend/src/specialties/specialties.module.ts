import { Module } from "@nestjs/common";
import { SpecialtiesService } from "./specialties.service.js";
import { SpecialtiesController } from "./specialties.controller.js";
import { Specialties } from "./entities/specialty.entity.js";
import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
  imports: [TypeOrmModule.forFeature([Specialties])],
  controllers: [SpecialtiesController],
  providers: [SpecialtiesService],
  exports: [SpecialtiesService],
})
export class SpecialtiesModule {}
