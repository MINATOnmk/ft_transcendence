import { IsOptional, IsUUID } from "class-validator";

export class FilterResultDto {
  @IsUUID()
  @IsOptional()
  booking_id?: string;
  @IsUUID()
  @IsOptional()
  patient_id?: string;
  @IsUUID()
  @IsOptional()
  doctor_id?: string;
}
