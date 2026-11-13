import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateBookingDto } from "./dto/create-booking.dto.js";
import { UpdateBookingDto } from "./dto/update-booking.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Booking } from "./entities/booking.entity.js";
import { FindOptionsWhere, In, Not, Repository } from "typeorm";
import { FilterBookingDto } from "./dto/filter-booking.dto.js";
import { SlotsService } from "@/slots/slots.service.js";
import { BookingStatus } from "./enums/booking-status.enum.js";
import { QueueService } from "@/queue/queue.service.js";

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
    private readonly slotService: SlotsService,
    private readonly queueService: QueueService,
  ) {}

  async create(dto: CreateBookingDto, userId: string) {
    const slot = await this.slotService.getOrCreateSlot(dto);
    if (!slot) {
      throw new NotFoundException("slot not found");
    }

    const patientBookings = await this.bookingRepository.find({
      where: {
        patient_id: dto.patient_id,
        status: Not(
          In([
            BookingStatus.CANCELLED,
            BookingStatus.COMPLETED,
            BookingStatus.NOSHOW,
          ]),
        ),
        slot: {
          doctor_id: dto.doctor_id,
          date: dto.date,
        },
      },
      relations: { slot: true },
    });
    if (patientBookings.length > 0) {
      throw new ConflictException(
        "patient already has an appointment with this doctor on this date",
      );
    }

    const alreadyBooked = await this.bookingRepository.exists({
      where: {
        status: Not(
          In([
            BookingStatus.CANCELLED,
            BookingStatus.COMPLETED,
            BookingStatus.NOSHOW,
          ]),
        ),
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
    const savedBooking = await this.bookingRepository.save(booking);
    await this.queueService.broadcastDoctorQueue(dto.doctor_id, dto.date);
    return savedBooking;
  }

  async getBookingByPatientId(patientId: string) {
    return await this.bookingRepository.find({
      where: { patient_id: patientId },
      relations: {
        slot: true,
      },
    });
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
    const booking = await this.bookingRepository.findOne({
      where: { id },
      relations: { slot: true },
    });
    if (!booking) {
      throw new NotFoundException("booking not found");
    }
    return booking;
  }

  async update(id: string, updateBookingDto: UpdateBookingDto) {
    const booking = await this.bookingRepository.findOne({
      where: { id },
      relations: { slot: true },
    });

    if (!booking) {
      throw new NotFoundException("booking not found");
    }

    Object.assign(booking, updateBookingDto);
    const savedBooking = await this.bookingRepository.save(booking);
    await this.queueService.broadcastDoctorQueue(
      booking.slot.doctor_id,
      booking.slot.date,
    );
    return savedBooking;
  }

  async remove(id: string) {
    const booking = await this.bookingRepository.findOne({
      where: { id },
      relations: { slot: true },
    });

    if (!booking) {
      throw new NotFoundException("booking not found");
    }
    const doctorId = booking.slot.doctor_id;
    const date = booking.slot.date;
    const removedBooking = await this.bookingRepository.remove(booking);
    await this.queueService.broadcastDoctorQueue(doctorId, date);
    return removedBooking;
  }
}
