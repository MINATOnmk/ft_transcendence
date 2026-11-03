import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity.js';
import { Repository } from 'typeorm';
import { Slot } from '../slots/entities/slot.entity.js';


@Injectable()
export class BookingService {

  constructor(@InjectRepository(Booking) private readonly bookingRepository: Repository<Booking>,
              @InjectRepository(Slot) private readonly slotRepository: Repository<Slot>)
  {

  }

  async create(dto: CreateBookingDto,userId:string) {
      const slot = await this.slotRepository.findOne({
    where : {
      doctor_id: dto.doctor_id,
      clinic_id: dto.clinic_id,
      date: dto.date,
      start_time: dto.start_time,
      end_time: dto.end_time,
    }
    ,});
        
      return slot;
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
