import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, LessThanOrEqual, MoreThan, MoreThanOrEqual, Not, Repository } from 'typeorm';
import { Slot } from './entities/slot.entity.js';
import { Doctor } from '@/doctor/entities/doctor.entity.js';
import { WorkingHourClinic } from '@/working-hours/entities/working-hour-clinic.entity.js';
import { Booking } from '@/booking/entities/booking.entity.js';
import { BookingStatus } from '@/booking/enums/booking-status.enum.js';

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
  constructor(
    @InjectRepository(Slot)
    private readonly slotRepository: Repository<Slot>,
    @InjectRepository(Doctor)
    private readonly doctorRepository: Repository<Doctor>,
    @InjectRepository(WorkingHourClinic)
    private readonly workingHourClinicRepository: Repository<WorkingHourClinic>,
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
  ) {}

  checkInterval(start:hourString,end:hourString) : boolean
  {
   const [startHours,startMinutes] = start.split(':').map(Number);
   const [endHours,endMinutes] = end.split(':').map(Number);

   if((startMinutes !== 0 && startMinutes !== 30) || (endMinutes !== 0 && endMinutes !== 30))
     return false;

    const totalStart = startHours * 60 + startMinutes;
    const totalEnd = endHours * 60 + endMinutes;

   return (totalEnd - totalStart + 1440) % 1440 === 30;
  }
  async getSlotAvailability(dto:SlotRequest) : Promise<Slot | null>
  {
    if(!this.checkInterval(dto.start_time,dto.end_time))
        throw new BadRequestException('invalid time interval');
    const doctor = await this.doctorRepository.findOne({
      where :{
        id:dto.doctor_id,
        clinic_id:dto.clinic_id
      }
    });
    if(!doctor || !doctor.is_active)
    {
      throw new NotFoundException('doctor not found or inactive in the selected clinic');
    }
    
    const numDay = new Date(`${dto.date}T12:00:00Z`).getUTCDay();
    const day = Object.values(weekDays)[(numDay + 6) % 7];


    const clinicAvailable = await this.workingHourClinicRepository.findOne({
      where:{
        clinic_id:dto.clinic_id,
        day_of_week:day,
        is_working:true,
        start_time:LessThanOrEqual(dto.start_time),
        end_time:MoreThanOrEqual(dto.end_time)
      }
    });

    if(!clinicAvailable)
      throw new BadRequestException('clinic not opened in the selected time');

    const alreadyBooked = await this.bookingRepository.exists({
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
    const existingSlot = await this.slotRepository.findOne({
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
    const slot = this.slotRepository.create(dto);
    return this.slotRepository.save(slot);
  }
} 
