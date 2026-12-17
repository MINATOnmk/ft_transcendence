import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Slot } from "./entities/slot.entity.js";
import { DoctorService } from "@/doctor/doctor.service.js";
import { WorkingHoursService } from "@/working-hours/working-hours.service.js";
import { SlotRequestDto } from "./dto/slot-request.dto.js";
import { BookingStatus } from "@/booking/enums/booking-status.enum.js";
import moment from "moment-timezone";
import { isUniqueViolation } from "@/common/db-errors.js";
import { ClinicService } from "@/clinic/clinic.service.js";

type hourString = `${string}:${string}`;
interface SlotRequest {
  doctor_id: string;
  clinic_id: string;
  date: string;
  start_time: hourString;
  end_time: hourString;
}
export interface SlotResponse {
  start_time: hourString;
  end_time: hourString;
  isAvailable: boolean;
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
    private clinicService: ClinicService,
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

    return totalEnd - totalStart === 30;
  }
  async getOrCreateSlot(dto: SlotRequest): Promise<Slot | null> {
    if (!this.checkInterval(dto.start_time, dto.end_time))
      throw new BadRequestException("invalid time interval");
    const doctor = (await this.doctorService.findOne(dto.doctor_id)).data;
    const clinic = (await this.clinicService.findOne(dto.clinic_id)).data;


    if(doctor.clinic_id != dto.clinic_id)
    {
        throw new BadRequestException('doctor does not belong to the choosen clinic');
    }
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

    const slotsOfDay = doctorSlots.filter(
      (ele) =>
        ele.clinic_id === dto.clinic_id && ele.day_of_week === day && ele.is_working,
    );
    if (slotsOfDay.length === 0)
      throw new BadRequestException(
        "doctor is not working in the selected date",
      );

    if (
      slotsOfDay[0].start_time > dto.start_time ||
      slotsOfDay[0].end_time < dto.end_time
    )
      throw new BadRequestException(
        "doctor is not available in the selected time",
      );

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
    try {
      return await this.slotRepository.save(slot);
    } catch (error) {
      if (isUniqueViolation(error)) {
        return await this.slotRepository.findOne({
          where: {
            doctor_id: dto.doctor_id,
            date: dto.date,
            start_time: dto.start_time,
            end_time: dto.end_time,
          },
        });
      }
      throw error;
    }
  }
  async checkAvailability(
    dto: SlotRequestDto,
    start_time: hourString,
    end_time: hourString,
  ): Promise<boolean> {
    const bookingStart = moment.tz(
      `${dto.date} ${start_time}`,
      "YYYY-MM-DD HH:mm",
      true,
      "Africa/Casablanca",
    );
    if (
      !bookingStart.isValid() ||
      bookingStart.isBefore(moment().add(5, "minutes"))
    ) {
      return false;
    }

    const slot = await this.slotRepository.findOne({
      where: {
        date: dto.date,
        doctor_id: dto.doctor_id,
        clinic_id: dto.clinic_id,
        start_time: start_time,
        end_time: end_time,
      },
      relations: { booking: true },
    });
    if (!slot) return true;

    for (const booking of slot.booking) {
      if (booking.status !== BookingStatus.CANCELLED) {
        return false;
      }
    }
    return true;
  }

  async getDailyAvailability(
    dto: SlotRequestDto,
  ): Promise<SlotResponse[] | null> {

    const toMinutes = (time: hourString): number => {
      const [hours, minutes] = time.split(":").map(Number);
      return hours * 60 + minutes;
    };

    const toTime = (minutes: number): hourString => {
      return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
    };

    const doctor = (await this.doctorService.findOne(dto.doctor_id)).data;
    if (!doctor) throw new BadRequestException("doctor do not exist");
    if (doctor.clinic_id != dto.clinic_id)
      throw new BadRequestException("doctor does not belong to the choosen clinic");
    const allSlots = (
      await this.workingHoursEmployeeService.findAllWorkingHourByEmployee(
        doctor.user_id,
      )
    ).data;

    const numDay = new Date(`${dto.date}T12:00:00Z`).getUTCDay();
    const day = Object.values(weekDays)[(numDay + 6) % 7];
    const daySlots = allSlots.filter(
      (ele) =>
        ele.clinic_id === dto.clinic_id && ele.day_of_week === day && ele.is_working,
    );


    if (daySlots.length <= 0)
      throw new BadRequestException(
        "doctor is not working in the selected date moew",
      );
    
    const start = Math.ceil(toMinutes(daySlots[0].start_time) / 30) * 30;
    const end = toMinutes(daySlots[0].end_time);
    const slots: SlotResponse[] = [];

    for (let i = start; i <= end - 30; i += 30) {
      const start = toTime(i);
      const end = toTime(i + 30);
      slots.push({
        start_time: start,
        end_time: end,
        isAvailable: await this.checkAvailability(dto, start, end),
      });
    }
    return slots;
  }
}
