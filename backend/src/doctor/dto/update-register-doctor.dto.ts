import { PartialType } from '@nestjs/mapped-types';
import { RegisterDoctorDto } from './register-doctor.dto.js';

export class UpdateRegisterDoctorDto extends PartialType(RegisterDoctorDto) {}
