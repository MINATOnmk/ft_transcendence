import { IsNotEmpty, IsString } from "class-validator";

export class CreateMedical {
  @IsNotEmpty()
  @IsString()
  blood_type: string;

  @IsNotEmpty()
  @IsString()
  allergies: string;

  @IsNotEmpty()
  @IsString()
  medical_history: string;

  @IsNotEmpty()
  @IsString()
  chronic_conditions: string;

  @IsNotEmpty()
  @IsString()
  current_medications: string;

  @IsNotEmpty()
  @IsString()
  emergency_medical_notes: string;
}
