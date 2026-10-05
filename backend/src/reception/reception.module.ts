<<<<<<< HEAD
import { Module } from '@nestjs/common';
import { ReceptionService } from './reception.service.js';
import { ReceptionController } from './reception.controller.js';

@Module({
=======
import { Module } from "@nestjs/common";
import { ReceptionService } from "./reception.service.js";
import { ReceptionController } from "./reception.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Reception } from "./entities/reception.entity.js";

@Module({
  imports: [TypeOrmModule.forFeature([Reception])],
>>>>>>> main
  controllers: [ReceptionController],
  providers: [ReceptionService],
})
export class ReceptionModule {}
