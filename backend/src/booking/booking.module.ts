import { Module } from "@nestjs/common";
import { BookingService } from "./booking.service.js";
import { BookingController } from "./booking.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Booking } from "./entities/booking.entity.js";
import { SlotsModule } from "@/slots/slots.module.js";
import { PatientModule } from "@/patient/patient.module.js";
import { ClinicModule } from "@/clinic/clinic.module.js";
@Module({
  imports: [
    TypeOrmModule.forFeature([Booking]),
    SlotsModule,
    PatientModule,
    ClinicModule,
  ],
  controllers: [BookingController],
  providers: [BookingService],
  exports: [BookingService],
})
export class BookingModule {}
