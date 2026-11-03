import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity.js';
import { Repository } from 'typeorm';
import { Slot } from '../slots/entities/slot.entity.js';
import { BookingStatus } from './enums/booking-status.enum.js';


@Injectable()
export class BookingService {

  constructor(@InjectRepository(Booking) private readonly bookingRepository: Repository<Booking>,
              @InjectRepository(Slot) private readonly slotRepository: Repository<Slot>)
  {

  }

  async create(dto: CreateBookingDto,userId:string) {
      const existingSlot = await this.slotRepository.findOne({
    where : {
      doctor_id: dto.doctor_id,
      clinic_id: dto.clinic_id,
      date: dto.date,
      start_time: dto.start_time,
      end_time: dto.end_time,
    }
    ,});
    if(existingSlot)
    {
      const activeBooking = existingSlot.booking.find(booking => booking.slot_id !== BookingStatus.CANCELLED);
      if(activeBooking)
      {
        throw new ConflictException('this slot is already booked');
      }
    }
        const slot = existingSlot ?? this.slotRepository.create(
          {
            doctor_id: dto.doctor_id,
            clinic_id: dto.clinic_id,
            date: dto.date,
            start_time: dto.start_time,
            end_time: dto.end_time,
          }
        )
        if(!existingSlot)
        {
          await this.slotRepository.save(slot);
        }
        const booking = this.bookingRepository.create({
          patient_id: dto.patient_id,
          reason:dto.reason,
          notes:dto.notes,
          created_by:userId,
          slot,
          slot_id:slot.id
        });
      return this.bookingRepository.save(booking);
  }

  findAll() {
    return `This action returns all booking`;
  }

  async findOne(id: string) {
    const booking = await this.bookingRepository.findOneBy({id});
    if(!booking)
    {
      throw new NotFoundException('booking not found');
    }
    return booking;
  }
                  
    async update(id: string, updateBookingDto: UpdateBookingDto) {
    const booking = await this.bookingRepository.findOneBy({id});

    if(!booking)
    {
      throw new NotFoundException('booking not found');
    }

    Object.assign(booking,updateBookingDto);
    return this.bookingRepository.save(booking);
    
  }

  async remove(id: string) {

    const booking = await this.bookingRepository.findOneBy({id});

    if(!booking)
    {
      throw new NotFoundException('booking not found');
    }
    return this.bookingRepository.remove(booking);
}
}
