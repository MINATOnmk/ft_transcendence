import { Module } from '@nestjs/common';
import { BookingService } from './booking.service.js';
import { BookingController } from './booking.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity.js';
import { Slot } from '../slots/entities/slot.entity.js';
import { SlotsService } from '@/slots/slots.service.js';

@Module({
  imports:[TypeOrmModule.forFeature([Booking,Slot])],
  controllers: [BookingController],
  providers: [BookingService,SlotsService],
})
export class BookingModule {}
