import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsString,
  IsUUID,
  Matches,
} from "class-validator";

type hourString = `${string}:${string}`;

enum weekDays {
  MONDAY = "Monday",
  TUESDAY = "Tuesday",
  WEDNESDAY = "Wednesday",
  THURSDAY = "Thursday",
  FRIDAY = "Friday",
  SATURDAY = "Saturday",
  SUNDAY = "Sunday",
}

export class CreateWHEmployeeDto {
  @IsNotEmpty()
  @IsUUID()
  clinic_id: string;

  @IsNotEmpty()
  @IsString()
  user_id: string;

  @IsNotEmpty()
  @IsEnum(weekDays)
  day_of_week: string;

  @IsNotEmpty()
  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, {
    message: "The time must be a valid time in the format HH:MM (00:00 to 23:59).",
  })
  start_time: hourString;

  @IsNotEmpty()
  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, {
    message: "The time must be a valid time in the format HH:MM (00:00 to 23:59).",
  })
  end_time: hourString;

  @IsNotEmpty()
  @IsBoolean()
  is_working: boolean;
}
