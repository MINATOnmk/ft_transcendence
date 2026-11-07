import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { EntityManager, LessThan, LessThanOrEqual, MoreThan, MoreThanOrEqual, Not } from 'typeorm';
import { Slot } from './entities/slot.entity.js';
import { Doctor } from '@/doctor/entities/doctor.entity.js';
import { WorkingHourClinic } from '@/working-hours/entities/working-hour-clinic.entity.js';
import { Booking } from '@/booking/entities/booking.entity.js';
import { BookingStatus } from '@/booking/enums/booking-status.enum.js';
import { hours } from '@nestjs/throttler';

type hourString = `${string}:${string}`;
interface SlotRequest
{
  doctor_id:string;
  clinic_id:string;
  date:string;
  start_time:hourString;
  end_time:hourString;
}

enum weekDays {
    MONDAY="Monday",
    TUESDAY="Tuesday",
    WEDNESDAY="Wednesday",
    THURSDAY="Thursday",
    FRIDAY="Friday",
    SATURDAY="Saturday",
    SUNDAY="Sunday",
}

@Injectable()
export class SlotsService {
  checkInterval(start:hourString,end:hourString) : boolean
  {
   let startTime = start.split(':')[1]; 
   let endTime = end.split(':')[1];
   if((startTime != '00' && startTime != '30') || (endTime != '00' && endTime != '30') )
     return false;
   return true;
  }
  async getSlotAvailability(dto:SlotRequest,manager:EntityManager,) : Promise<Slot | null>
  {
    if(dto.start_time >= dto.end_time || !this.checkInterval(dto.start_time,dto.end_time))
        throw new BadRequestException('invalid time interval');
    const doctor = await manager.getRepository(Doctor).findOne({
      where :{
        id:dto.doctor_id
      },
      lock:{
        mode:'pessimistic_write'
      }
    });
    if(!doctor || !doctor.is_active)
    {
      throw new NotFoundException('doctor not found or inactive');
    }
    
    let numDay = new Date(`${dto.date}T12:00:00Z`).getUTCDay();
    numDay++;
    const day = Object.values(weekDays)[(numDay + 6) % 7];


    const clinicAvailable = await manager.getRepository(WorkingHourClinic).findOne({
      where:{
        clinic_id:dto.clinic_id,
        day_of_week:day,
        start_time:MoreThanOrEqual(dto.start_time),
        end_time:LessThanOrEqual(dto.end_time)
      }
    });

    if(!clinicAvailable)
      throw new BadRequestException('clinic not opened in the selected time');
    const alreadyBooked = await manager
      .getRepository(Booking)
      .exists({
        where: {
          status: Not(BookingStatus.CANCELLED),
          slot: {
            doctor_id: dto.doctor_id,
            date: dto.date,
            start_time: LessThan(dto.end_time),
            end_time: MoreThan(dto.start_time),
          },
        },
      });

      if(alreadyBooked)
      {
        throw new ConflictException('slot alredy booked');
      }
      const slotRepository = manager.getRepository(Slot);
      const existingSlot = slotRepository.findOne({
        where:{
          doctor_id:dto.doctor_id,
          clinic_id:dto.clinic_id,
          start_time:dto.start_time,
          end_time:dto.end_time,
          date:dto.date
        }
      });
      if(existingSlot){
        return existingSlot;
      }
      const slot = slotRepository.create(dto);
      console.log('here');
      return slotRepository.save(slot);
  }
} 
