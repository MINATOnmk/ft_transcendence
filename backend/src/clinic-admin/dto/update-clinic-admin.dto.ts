import { PartialType } from '@nestjs/mapped-types';
import { CreateClinicAdminDto } from './create-clinic-admin.dto.js';
import { IsEmail, IsOptional } from 'class-validator';

export class UpdateClinicAdminDto extends PartialType(CreateClinicAdminDto) {
    @IsEmail()
    @IsOptional()
    email?: string;
}
