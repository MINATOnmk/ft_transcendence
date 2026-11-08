import { Module } from '@nestjs/common';
import { SlotsService } from './slots.service.js';
import { SlotsController } from './slots.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Slot } from './entities/slot.entity.js';
import { Doctor } from '@/doctor/entities/doctor.entity.js';
import { WorkingHourClinic } from '@/working-hours/entities/working-hour-clinic.entity.js';
import { Booking } from '@/booking/entities/booking.entity.js';

@Module({
  imports:[TypeOrmModule.forFeature([Slot, Doctor, WorkingHourClinic, Booking])],
  controllers: [SlotsController],
  providers: [SlotsService],
  exports:[SlotsService]
})
export class SlotsModule {}
