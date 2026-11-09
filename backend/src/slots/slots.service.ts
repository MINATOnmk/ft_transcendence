import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import {

  Repository,
} from "typeorm";
import { Slot } from "./entities/slot.entity.js";
import { DoctorService } from "@/doctor/doctor.service.js";
import { WorkingHoursService } from "@/working-hours/working-hours.service.js";

type hourString = `${string}:${string}`;
interface SlotRequest {
  doctor_id: string;
  clinic_id: string;
  date: string;
  start_time: hourString;
  end_time: hourString;
}

enum weekDays {
  MONDAY = "Monday",
  TUESDAY = "Tuesday",
  WEDNESDAY = "Wednesday",
  THURSDAY = "Thursday",
  FRIDAY = "Friday",
  SATURDAY = "Saturday",
  SUNDAY = "Sunday",
}

@Injectable()
export class SlotsService {
  constructor(
    @InjectRepository(Slot)
    private readonly slotRepository: Repository<Slot>,
    private doctorService: DoctorService,
    private workingHoursEmployeeService: WorkingHoursService,
  ) {}

  checkInterval(start: hourString, end: hourString): boolean {
    const [startHours, startMinutes] = start.split(":").map(Number);
    const [endHours, endMinutes] = end.split(":").map(Number);

    if (
      (startMinutes !== 0 && startMinutes !== 30) ||
      (endMinutes !== 0 && endMinutes !== 30)
    )
      return false;

    const totalStart = startHours * 60 + startMinutes;
    const totalEnd = endHours * 60 + endMinutes;

    return (totalEnd - totalStart + 1440) % 1440 === 30;
  }
  async getSlotAvailability(dto: SlotRequest): Promise<Slot | null> {
    if (!this.checkInterval(dto.start_time, dto.end_time))
      throw new BadRequestException("invalid time interval");
    const doctor = (await this.doctorService.findOne(dto.doctor_id)).data;
    
    if (!doctor || !doctor.is_active) {
      throw new NotFoundException(
        "doctor not found or inactive in the selected clinic",
      );
    }

    const numDay = new Date(`${dto.date}T12:00:00Z`).getUTCDay();
    const day = Object.values(weekDays)[(numDay + 6) % 7];

    const doctorSlots = (
      await this.workingHoursEmployeeService.findAllWorkingHourByEmployee(
        doctor.user_id,
      )
    ).data;
    
    const slotsOfDay = doctorSlots.filter((ele) => ele.day_of_week === day);

    if(slotsOfDay[0].start_time > dto.start_time || slotsOfDay[0].end_time < dto.end_time)
        throw new BadRequestException('doctor is not available in the selected time');

   
    const existingSlot = await this.slotRepository.findOne({
      where: {
        doctor_id: dto.doctor_id,
        clinic_id: dto.clinic_id,
        start_time: dto.start_time,
        end_time: dto.end_time,
        date: dto.date,
      },
    });
    if (existingSlot) {
      return existingSlot;
    }
    const slot = this.slotRepository.create(dto);
    return await this.slotRepository.save(slot);
  }
}
