import { IsAddress, IsPassword, IsPersonName, IsPhone } from "@/common/validation-rules.js";
// patient/dto/update-patient.dto.ts
import { IsDateString, IsEnum, IsOptional, IsString, Matches } from 'class-validator';
import { Gender } from '../../common/enums/gender.enum.js';


export class CreatePatientDto {
  @IsOptional() @IsString()
  @IsPersonName()
  firstName?: string;

  @IsOptional() @IsString()
  @IsPersonName()
  lastName?: string;

  @IsOptional() @IsString()
  @IsPhone()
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
  @IsAddress()
  address?: string;

  @IsOptional() @IsString()
  @IsPhone()
  emergencyContactPhone?: string;
}
