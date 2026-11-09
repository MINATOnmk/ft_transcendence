import { Module } from '@nestjs/common';
import { SlotsService } from './slots.service.js';
import { SlotsController } from './slots.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Slot } from './entities/slot.entity.js';
import { DoctorModule } from '@/doctor/doctor.module.js';
import { WorkingHoursModule } from '@/working-hours/working-hours.module.js';
import { BookingModule } from '@/booking/booking.module.js';
import { BookingService } from '@/booking/booking.service.js';

@Module({
  imports:[TypeOrmModule.forFeature([Slot]),DoctorModule,WorkingHoursModule],
  controllers: [SlotsController],
  providers: [SlotsService],
  exports:[SlotsService]
})
export class SlotsModule {}
