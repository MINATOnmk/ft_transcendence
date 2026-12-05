// patient/dto/create-patient.dto.ts
import { IsEnum, IsOptional, IsString, Matches } from 'class-validator';
import { Gender } from '../../common/enums/gender.enum.js';
import { IsAddress, IsBirthDate, IsPersonName, IsPhone } from '../../common/validation-rules.js';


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

  @IsOptional() @IsBirthDate()
  dateOfBirth?: string;

  @IsOptional() @IsEnum(Gender)
  gender?: Gender;

  @IsOptional() @IsString()
  @IsAddress()
  address?: string;

  @IsOptional() @IsString()
  @IsPhone()
  emergencyContactPhone?: string;
}
