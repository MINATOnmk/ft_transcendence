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
          throw new NotFoundException('slot not available');
        }
      return slot;
  }

  findAll() {
    return `This action returns all booking`;
  }

  findOne(id: number) {
    return `This action returns a #${id} booking`;
  }

  update(id: number, updateBookingDto: UpdateBookingDto) {
    return `This action updates a #${id} booking`;
  }

  remove(id: number) {
    return `This action removes a #${id} booking`;
  }
}
