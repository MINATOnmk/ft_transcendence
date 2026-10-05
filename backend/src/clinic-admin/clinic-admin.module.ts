import { Module } from '@nestjs/common';
import { ClinicAdminService } from './clinic-admin.service.js';
import { ClinicAdminController } from './clinic-admin.controller.js';
<<<<<<< HEAD

@Module({
=======
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClinicAdmin } from './entities/clinic-admin.entity.js';

@Module({
    imports: [TypeOrmModule.forFeature([ClinicAdmin])],
>>>>>>> main
  controllers: [ClinicAdminController],
  providers: [ClinicAdminService],
})
export class ClinicAdminModule {}
