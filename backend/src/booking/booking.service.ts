import {
    BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateBookingDto } from "./dto/create-booking.dto.js";
import { UpdateBookingDto } from "./dto/update-booking.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Booking } from "./entities/booking.entity.js";
import { FindOptionsWhere, Not, Repository } from "typeorm";
import { FilterBookingDto } from "./dto/filter-booking.dto.js";
import { SlotsService } from "@/slots/slots.service.js";
import { BookingStatus } from "./enums/booking-status.enum.js";

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
    private readonly slotService: SlotsService,
  ) {}

  async create(dto: CreateBookingDto, userId: string) {
    const hasBookingForDay = await this.bookingRepository.exists({
      where: {
        patient_id: dto.patient_id,
        status: Not(BookingStatus.CANCELLED),
        slot: {
          doctor_id: dto.doctor_id,
          date: dto.date,
        },
      },
    });
    if (hasBookingForDay) {
      throw new BadRequestException(
        'you are allowed to book only one slot a day for the same doctor',
      );
    }
    const slot = await this.slotService.getOrCreateSlot(dto);
    if (!slot) {
      throw new NotFoundException("slot not found");
    }
    const alreadyBooked = await this.bookingRepository.exists({
      where: {
        status: Not(BookingStatus.CANCELLED),
        slot_id: slot.id,
      },
    });
    if (alreadyBooked) {
      throw new ConflictException("slot alredy booked");
    }
    const booking = this.bookingRepository.create({
      patient_id: dto.patient_id,
      reason: dto.reason,
      notes: dto.notes,
      created_by: userId,
      slot,
      slot_id: slot.id,
    });
    return this.bookingRepository.save(booking);
  }

  async findAll(filter: FilterBookingDto): Promise<Booking[]> {
    const { clinic_id, doctor_id, date, patient_id, status, created_by } =
      filter;
    const where: FindOptionsWhere<Booking> = {};
    if (patient_id) where.patient_id = patient_id;
    if (created_by) where.created_by = created_by;
    if (status) where.status = status;
    if (clinic_id || doctor_id || date) {
      where.slot = {};
      if (clinic_id) where.slot.clinic_id = clinic_id;
      if (doctor_id) where.slot.doctor_id = doctor_id;
      if (date) where.slot.date = date;
    }
    return await this.bookingRepository.find({
      where,
      relations: {
        slot: {
          doctor: true,
          clinic: true,
        },
        patient: true,
      },
    });
  }

  async findOne(id: string) {
    const booking = await this.bookingRepository.findOneBy({ id });
    if (!booking) {
      throw new NotFoundException("booking not found");
    }
    return booking;
  }

  async update(id: string, updateBookingDto: UpdateBookingDto) {
    const booking = await this.bookingRepository.findOneBy({ id });

    if (!booking) {
      throw new NotFoundException("booking not found");
    }

    Object.assign(booking, updateBookingDto);
    return this.bookingRepository.save(booking);
  }

  async remove(id: string) {
    const booking = await this.bookingRepository.findOneBy({ id });

    if (!booking) {
      throw new NotFoundException("booking not found");
    }
    return this.bookingRepository.remove(booking);
  }
  getBookingsByUserId(userId: string) {
    return this.bookingRepository.find({
      where: {
        patient: { user_id: userId },
      },
      relations: {
        slot: true,
      },
    });
  }

  // * #############################################################
  async findHistory(clinicId: string) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 7);

    const query = await this.bookingRepository
      .createQueryBuilder("booking")
      .innerJoin("booking.slot", "slot")
      .innerJoin("slot.doctor", "doctor")
      .select("booking.status", "status")
      .addSelect("DATE(booking.created_at)", "day")
      .addSelect("COUNT(booking.id)", "count")
      .where("doctor.clinic_id = :clinicId", { clinicId })
      .andWhere("booking.created_at >= :startDate", { startDate })
      .groupBy("booking.status")
      .addGroupBy("DATE(booking.created_at)")
      .orderBy("day", "ASC")
      .getRawMany<{ status: string; day: string; count: string }>();

    return { success: true, query, timestamp: new Date().toISOString() }; 
  }
}
