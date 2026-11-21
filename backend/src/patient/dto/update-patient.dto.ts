// patient/dto/update-patient.dto.ts
import { IsDateString, IsEnum, IsOptional, IsString, Matches } from 'class-validator';
import { Gender } from '../../common/enums/gender.enum.js';


export class CreatePatientDto {
  @IsOptional() @IsString()
  firstName?: string;

  @IsOptional() @IsString()
  lastName?: string;

  @IsOptional() @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  @Matches(/^[A-Z0-9]{6,8}$/)
  cin?: string;

  @IsOptional() @IsDateString()
  dateOfBirth?: string;          // "2000-05-20"

  @IsOptional() @IsEnum(Gender)
  gender?: Gender;               // or @IsEnum(Gender) if you made an enum

  @IsOptional() @IsString()
  address?: string;

  @IsOptional() @IsString()
  emergencyContactPhone?: string;
}
