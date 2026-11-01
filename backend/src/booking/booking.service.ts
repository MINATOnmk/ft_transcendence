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

  async create(createBookingDto: CreateBookingDto) {
      const slot = await this.slotRepository.findOneBy({id:createBookingDto.slot_id});
        if(!slot)
        {

        }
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
