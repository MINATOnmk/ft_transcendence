import { IsIn, IsOptional, IsString, MaxLength } from "class-validator";

// empty string = "not set" (the form sends "" for an empty select)
export const BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", ""];

export class CreateMedical {
  @IsOptional()
  @IsIn(BLOOD_TYPES, { message: "blood_type must be one of A+, A-, B+, B-, AB+, AB-, O+, O-" })
  blood_type?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  allergies?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  medical_history?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  chronic_conditions?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  current_medications?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  emergency_medical_notes?: string;
}
