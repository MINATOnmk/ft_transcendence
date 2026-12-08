import { PartialType } from '@nestjs/mapped-types';
import { CreateDoctorDto } from './create-doctor.dto.js';
import { IsEmail, IsOptional } from 'class-validator';

export class UpdateDoctorDto extends PartialType(CreateDoctorDto) {

    @IsEmail()
    @IsOptional()
    email?: string;
}
