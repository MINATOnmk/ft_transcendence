import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  ForbiddenException,
} from "@nestjs/common";
import { CreateBookingDto } from "./dto/create-booking.dto.js";
import { UpdateBookingDto } from "./dto/update-booking.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Booking } from "./entities/booking.entity.js";
import { FindOptionsWhere, Not, Repository } from "typeorm";
import { FilterBookingDto } from "./dto/filter-booking.dto.js";
import { SlotsService } from "@/slots/slots.service.js";
import { BookingStatus } from "./enums/booking-status.enum.js";
import { UserRole } from "@/common/enums/role.enum.js";
import { Slot } from "@/slots/entities/slot.entity.js";
import { PatientService } from "@/patient/patient.service.js";
import { ClinicService } from "@/clinic/clinic.service.js";
import moment from "moment-timezone";
import { isUniqueViolation } from "@/common/db-errors.js";

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
    private readonly slotService: SlotsService,
    private readonly patientService: PatientService,
    private readonly clinicService: ClinicService,
  ) {}
  applyBookingReadAccess(
    where: FindOptionsWhere<Booking>,
    slotWhere: FindOptionsWhere<Slot>,
    caller: { userId: string; role: UserRole },
  ): void {
    switch (caller.role) {
      case UserRole.PATIENT:
        where.patient = {
          user_id: caller.userId,
        };
        break;
      case UserRole.DOCTOR:
        slotWhere.doctor = {
          user_id: caller.userId,
        };
        break;
      case UserRole.CLINIC_ADMIN:
        slotWhere.clinic = {
          created_by: {
            user_id: caller.userId,
          },
        };
        break;
      case UserRole.RECEPTION_EMPLOYEE:
        slotWhere.clinic = {
          receptions: {
            user_id: caller.userId,
            is_active: true,
          },
        };
        break;
      default:
        throw new ForbiddenException("you cant acces this booking list");
    }
    where.slot = slotWhere;
  }
  async create(dto: CreateBookingDto, userId: string) {
    const patient = await this.patientService.findByUserId(userId);

    if (patient.id !== dto.patient_id) {
      throw new ForbiddenException("You can only create bookings for yourself");
    }

    const clinic = (await this.clinicService.findOne(dto.clinic_id)).data;
    if (clinic.status !== "active") {
      throw new BadRequestException("This clinic is not accepting bookings");
    }

    const bookingStart = moment.tz(
      `${dto.date} ${dto.start_time}`,
      "YYYY-MM-DD HH:mm",
      true,
      "Africa/Casablanca",
    );
    if (!bookingStart.isValid()) {
      throw new BadRequestException("Invalid booking date or start time");
    }
    if (bookingStart.isBefore(moment().add(5, "minutes"))) {
      throw new BadRequestException(
        "Bookings must be made at least 5 minutes before the start time",
      );
    }
    return this.bookingRepository.manager.transaction(async (manager) => {
      await manager.query("SELECT pg_advisory_xact_lock(hashtext($1))", [
        `${dto.patient_id}:${dto.doctor_id}:${dto.date}`,
      ]);
      const bookingRepository = manager.getRepository(Booking);
      const hasBookingForDay = await bookingRepository.exists({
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
          "you are allowed to book only one slot a day for the same doctor",
        );
      }
      const slot = await this.slotService.getOrCreateSlot(dto);
      if (!slot) {
        throw new NotFoundException("slot not found");
      }
      const alreadyBooked = await bookingRepository.exists({
        where: {
          status: Not(BookingStatus.CANCELLED),
          slot_id: slot.id,
        },
      });
      if (alreadyBooked) {
        throw new ConflictException("slot alredy booked");
      }
      const booking = bookingRepository.create({
        patient_id: dto.patient_id,
        reason: dto.reason,
        notes: dto.notes,
        created_by: userId,
        slot,
        slot_id: slot.id,
      });
      try {
        return await bookingRepository.save(booking);
      } catch (error) {
        if (isUniqueViolation(error)) {
          throw new ConflictException("slot alredy booked");
        }
        throw error;
      }
    });
  }

  async findAll(
    filter: FilterBookingDto,
    caller: { userId: string; role: UserRole },
  ): Promise<Booking[]> {
    const { clinic_id, doctor_id, date, patient_id, status, created_by } =
      filter;
    const where: FindOptionsWhere<Booking> = {};
    const slotWhere: FindOptionsWhere<Slot> = {};
    if (patient_id) where.patient_id = patient_id;
    if (created_by) where.created_by = created_by;
    if (status) where.status = status;
    if (clinic_id) slotWhere.clinic_id = clinic_id;
    if (doctor_id) slotWhere.doctor_id = doctor_id;
    if (date) slotWhere.date = date;

    this.applyBookingReadAccess(where, slotWhere, caller);

    return await this.bookingRepository.find({
      where,
      relations: {
        slot: {
          doctor: { specialty: true },
          clinic: true,
        },
        patient: true,
      },
    });
  }

  async findOne(id: string, caller: { userId: string; role: UserRole }) {
    const where: FindOptionsWhere<Booking> = { id };
    const slotWhere: FindOptionsWhere<Slot> = {};

    this.applyBookingReadAccess(where, slotWhere, caller);

    const booking = await this.bookingRepository.findOne({ where });

    if (!booking) {
      throw new NotFoundException("booking not found");
    }

    return booking;
  }

  private canChangeBookingStatus(
    role: UserRole,
    status: BookingStatus,
  ): boolean {
    switch (role) {
      case UserRole.PATIENT:
        return status === BookingStatus.CANCELLED;
      case UserRole.RECEPTION_EMPLOYEE:
        return (
          status === BookingStatus.CHECKEDIN ||
          status === BookingStatus.CANCELLED
        );
      case UserRole.DOCTOR:
        return status === BookingStatus.COMPLETED;
      default:
        return false;
    }
  }

  async update(
    id: string,
    dto: UpdateBookingDto,
    caller: { userId: string; role: UserRole },
  ) {
    const status = dto.status;

    if (!status) {
      throw new BadRequestException("status is required");
    }

    if (!this.canChangeBookingStatus(caller.role, status)) {
      throw new ForbiddenException("You cannot make this status change");
    }

    if (
      dto.cancellation_reason !== undefined &&
      status !== BookingStatus.CANCELLED
    ) {
      throw new BadRequestException(
        "A cancellation reason requires cancellation",
      );
    }

    const booking = await this.findOne(id, caller);

    let expectedStatus = BookingStatus.PENDING;

    if (status === BookingStatus.COMPLETED) {
      expectedStatus = BookingStatus.CHECKEDIN;
    }

    if (booking.status !== expectedStatus) {
      throw new BadRequestException("Invalid booking status transition");
    }

    const changes: {
      status: BookingStatus;
      cancelled_by?: string;
      cancellation_reason?: string;
    } = { status };

    if (status === BookingStatus.CANCELLED) {
      const slot = await this.bookingRepository.manager.findOneBy(Slot, {
        id: booking.slot_id,
      });
      if (!slot) throw new NotFoundException("Slot not found");

      const bookingStart = moment.tz(
        `${slot.date} ${slot.start_time}`,
        "YYYY-MM-DD HH:mm",
        true,
        "Africa/Casablanca",
      );
      if (!bookingStart.isAfter(moment())) {
        throw new ConflictException("Bookings can only be cancelled before they start");
      }

      changes.cancelled_by = caller.userId;
      changes.cancellation_reason = dto.cancellation_reason ?? "";
    }

    const result = await this.bookingRepository.update(
      { id: booking.id, status: expectedStatus },
      changes,
    );

    if (result.affected !== 1) {
      throw new ConflictException("Booking changed; refresh and try again");
    }

    return this.findOne(id, caller);
  }

  async remove(id: string, caller: { userId: string; role: UserRole }) {
    if (caller.role !== UserRole.CLINIC_ADMIN) {
      throw new ForbiddenException("Unauthorized operation");
    }
    const booking = await this.findOne(id, caller);
    return this.bookingRepository.remove(booking);
  }
  getBookingsByUserId(userId: string) {
    return this.bookingRepository.find({
      where: {
        patient: { user_id: userId },
      },
      relations: {
        // the "My appointments" page shows the doctor and clinic of each slot , added clinic: true here
        slot: { doctor: true, clinic: true }, //, added clinic: true here
      },
    });
  }
  async markOverdueAsNoShow() {
   
    const query = await this.bookingRepository
      .createQueryBuilder("booking")
      .select("booking.id")
      .innerJoin("booking.slot", "slot")
      .where(
        `
        ((slot.date + slot.end_time::time)
        AT TIME ZONE 'Africa/Casablanca')
        <= NOW() - INTERVAL '2 hours'`,
      )
      .andWhere("booking.status = :status", { status: BookingStatus.PENDING })
      .getMany();

    for (const booking of query) {
      await this.bookingRepository.update(
        { id: booking.id, status: BookingStatus.PENDING },
        { status: BookingStatus.NOSHOW },
      );
    }
  }
  // * #############################################################
  async findHistory(clinicId: string): Promise<{
    success: boolean;
    data: {
      day: string;
      pendingCount: number;
      completedCount: number;
      noshowCount: number;
      checkedinCount: number;
      cancelledCount: number;
    }[];
    timestamp: string;
  }> {
    const today = moment.tz("Africa/Casablanca").startOf("day");
    const endDate = today.format("YYYY-MM-DD");
    const startDate = today.clone().subtract(6, "days").format("YYYY-MM-DD");

    const query: {
      status: string;
      day: string;
      count: string;
    }[] = await this.bookingRepository
      .createQueryBuilder("booking")
      .innerJoin("booking.slot", "slot")
      .select("booking.status", "status")
      .addSelect("DATE(slot.date)::text", "day")
      .addSelect("COUNT(booking.id)", "count")
      .where("slot.clinic_id = :clinicId", { clinicId })
      .andWhere("slot.date >= :startDate", { startDate })
      .andWhere("slot.date <= :endDate", { endDate })
      .groupBy("booking.status")
      .addGroupBy("DATE(slot.date)")
      .getRawMany<{ status: string; day: string; count: string }>();

    let data: {
      day: string;
      pendingCount: number;
      completedCount: number;
      noshowCount: number;
      checkedinCount: number;
      cancelledCount: number;
    }[] = [];

    for (let i = 0; i < 7; i++) {
      const key = today.clone().subtract(i, "days").format("YYYY-MM-DD");

      const pendingCount = Number(
        query.find(
          (ele) => ele.day === key && ele.status === BookingStatus.PENDING,
        )?.count ?? 0,
      );
      const completedCount = Number(
        query.find(
          (ele) => ele.day === key && ele.status === BookingStatus.COMPLETED,
        )?.count ?? 0,
      );
      const noshowCount = Number(
        query.find(
          (ele) => ele.day === key && ele.status === BookingStatus.NOSHOW,
        )?.count ?? 0,
      );
      const checkedinCount = Number(
        query.find(
          (ele) => ele.day === key && ele.status === BookingStatus.CHECKEDIN,
        )?.count ?? 0,
      );
      const cancelledCount = Number(
        query.find(
          (ele) => ele.day === key && ele.status === BookingStatus.CANCELLED,
        )?.count ?? 0,
      );

      data.push({
        day: key,
        pendingCount,
        completedCount,
        noshowCount,
        checkedinCount,
        cancelledCount,
      });
    }

    return { success: true, data, timestamp: new Date().toISOString() };
  }
}
