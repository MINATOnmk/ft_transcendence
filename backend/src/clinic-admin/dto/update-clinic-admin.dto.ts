import { PartialType } from '@nestjs/mapped-types';
import { CreateClinicAdminDto } from './create-clinic-admin.dto.js';

export class UpdateClinicAdminDto extends PartialType(CreateClinicAdminDto) {}
