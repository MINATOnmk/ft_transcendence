import { IsDateString, IsOptional, IsString, MaxLength, Matches } from "class-validator";
type hourString = `${string}:${string}`;
export class CreateBookingDto {
  @IsString()
  patient_id: string;

  @IsString()
  doctor_id: string;

  @IsString()
  clinic_id: string;

  @IsDateString()
  date: string;

  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  start_time: hourString;

  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  end_time: hourString;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  reason?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;
}
