import { PartialType } from "@nestjs/mapped-types";
import { CreateBookingDto } from "./create-booking.dto.js";
import { BookingStatus } from "../enums/booking-status.enum.js";
import { IsEnum, IsOptional, IsString,MaxLength } from "class-validator";

export class UpdateBookingDto extends PartialType(CreateBookingDto) {
  @IsOptional()
  @IsEnum(BookingStatus)
  status?: BookingStatus;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  cancellation_reason?: string;
}
