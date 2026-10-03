import { IsNotEmpty, IsString, IsUUID } from "class-validator";

type HourString = `${string}:${string}`;

export class CreateWorkingHourClinicDto {
  @IsNotEmpty()
  @IsUUID()
  clinic_id: string;

  @IsNotEmpty()
  @IsString()
  day_of_week: string;

  @IsNotEmpty()
  @IsString()
  start_time: HourString;

  @IsNotEmpty()
  @IsString()
  end_time: HourString;

  @IsNotEmpty()
  @IsString()
  is_working: boolean;
}
