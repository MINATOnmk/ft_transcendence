import { IsOptional, IsString } from "class-validator";

export class CreateMedical {
  @IsOptional()
  @IsString()
  blood_type?: string;

  @IsOptional()
  @IsString()
  allergies?: string;

  @IsOptional()
  @IsString()
  medical_history?: string;

  @IsOptional()
  @IsString()
  chronic_conditions?: string;

  @IsOptional()
  @IsString()
  current_medications?: string;

  @IsOptional()
  @IsString()
  emergency_medical_notes?: string;
}
