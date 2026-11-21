import { BookingStatus } from "../enums/booking-status.enum.js";
import { IsEnum, IsOptional, IsString,MaxLength } from "class-validator";

export class UpdateBookingDto  {
  @IsOptional()
  @IsEnum(BookingStatus)
  status?: BookingStatus;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  cancellation_reason?: string;
}
