import { Module } from '@nestjs/common';
import { ClinicAdminService } from './clinic-admin.service.js';
import { ClinicAdminController } from './clinic-admin.controller.js';

@Module({
  controllers: [ClinicAdminController],
  providers: [ClinicAdminService],
})
export class ClinicAdminModule {}
