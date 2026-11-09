import { PartialType } from "@nestjs/mapped-types";
import { CreateBookingDto } from "./create-booking.dto.js";
import { BookingStatus } from "../enums/booking-status.enum.js";
import { IsEnum, IsOptional, IsString } from "class-validator";

export class UpdateBookingDto extends PartialType(CreateBookingDto) {
  @IsOptional()
  @IsEnum(BookingStatus)
  status?: BookingStatus;

  @IsOptional()
  @IsString()
  cancellation_reason?: string;
}
