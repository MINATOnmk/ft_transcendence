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
  @Matches(/^\d{2}:\d{2}$/, {
    message: "The time must be in the format XX:XX.",
  })
  start_time: hourString;

  @IsNotEmpty()
  @IsString()
  @Matches(/^\d{2}:\d{2}$/, {
    message: "The time must be in the format XX:XX.",
  })
  end_time: hourString;

  @IsNotEmpty()
  @IsBoolean()
  is_working: boolean;
}
