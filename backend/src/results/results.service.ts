import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  ForbiddenException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { FindOptionsWhere, Repository } from "typeorm";
import { Result } from "./entities/result.entity.js";
import { CreateResultDto } from "./dto/create-result.dto.js";
import { UpdateResultDto } from "./dto/update-result.dto.js";
import { FilterResultDto } from "./dto/filter-result.dto.js";
import { Booking } from "@/booking/entities/booking.entity.js";
import { BookingService } from "@/booking/booking.service.js";
import { BookingStatus } from "@/booking/enums/booking-status.enum.js";
import { DoctorService } from "@/doctor/doctor.service.js";
import { UserRole } from "@/common/enums/role.enum.js";
import { isUniqueViolation } from "@/common/db-errors.js";

@Injectable()
export class ResultsService {
  constructor(
    @InjectRepository(Result)
    private readonly resultRepository: Repository<Result>,
    private readonly bookingService: BookingService,
    private readonly doctorService: DoctorService,
  ) {}
  applyResultReadAccess(
    where: FindOptionsWhere<Result>,
    bookingWhere: FindOptionsWhere<Booking>,
    caller: { userId: string; role: UserRole },
  ): void {
    switch (caller.role) {
      case UserRole.PATIENT:
        bookingWhere.patient = {
          user_id: caller.userId,
        };
        break;
      case UserRole.DOCTOR:
        bookingWhere.slot = {
          clinic: {
            doctors: {
              user_id: caller.userId,
            },
          },
        };
        break;
      case UserRole.CLINIC_ADMIN:
        bookingWhere.slot = {
          clinic: {
            created_by: {
              user_id: caller.userId,
            },
          },
        };
        break;
      case UserRole.SUPER_ADMIN:
        break;
      default:
        throw new ForbiddenException("you cant acces this result");
    }
    where.booking = bookingWhere;
  }

  private checkFollowUp(
    follow_up_required: boolean | undefined,
    follow_up_date: string | null | undefined,
  ): void {
    if (follow_up_required && !follow_up_date) {
      throw new BadRequestException(
        "follow_up_date is required when follow_up_required is true",
      );
    }
  }

  async create(dto: CreateResultDto, caller: { userId: string; role: UserRole }) {
    const doctor = (await this.doctorService.findOneByUSerId(caller.userId)).data;
    const booking = await this.bookingService.findOne(dto.booking_id, caller);

    if (
      booking.status !== BookingStatus.CHECKEDIN &&
      booking.status !== BookingStatus.COMPLETED
    ) {
      throw new BadRequestException(
        "you can only add a result to a checked in or completed booking",
      );
    }
    this.checkFollowUp(dto.follow_up_required, dto.follow_up_date);

    const result = this.resultRepository.create({
      ...dto,
      follow_up_date: dto.follow_up_required ? dto.follow_up_date : null,
      doctor_id: doctor.id,
    });
    try {
      return await this.resultRepository.save(result);
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ConflictException("this booking already has a result");
      }
      throw error;
    }
  }

  async findAll(
    filter: FilterResultDto,
    caller: { userId: string; role: UserRole },
  ): Promise<Result[]> {
    const { booking_id, patient_id, doctor_id } = filter;
    const where: FindOptionsWhere<Result> = {};
    const bookingWhere: FindOptionsWhere<Booking> = {};
    if (booking_id) where.booking_id = booking_id;
    if (doctor_id) where.doctor_id = doctor_id;
    if (patient_id) bookingWhere.patient_id = patient_id;

    this.applyResultReadAccess(where, bookingWhere, caller);

    return await this.resultRepository.find({
      where,
      relations: {
        booking: {
          slot: { clinic: true },
          patient: true,
        },
        doctor: true,
        attachments: true,
      },
      order: { created_at: "DESC" },
    });
  }

  async findOne(id: string, caller: { userId: string; role: UserRole }) {
    const where: FindOptionsWhere<Result> = { id };
    const bookingWhere: FindOptionsWhere<Booking> = {};

    this.applyResultReadAccess(where, bookingWhere, caller);

    const result = await this.resultRepository.findOne({
      where,
      relations: {
        booking: {
          slot: { clinic: true },
          patient: true,
        },
        doctor: true,
        attachments: true,
      },
    });

    if (!result) {
      throw new NotFoundException("result not found");
    }

    return result;
  }

  async findOwn(id: string, caller: { userId: string; role: UserRole }) {
    if (caller.role !== UserRole.DOCTOR) {
      throw new ForbiddenException("Unauthorized operation");
    }
    const result = await this.resultRepository.findOne({
      where: {
        id,
        doctor: { user_id: caller.userId },
      },
    });

    if (!result) {
      throw new NotFoundException("result not found");
    }

    return result;
  }

  async update(
    id: string,
    dto: UpdateResultDto,
    caller: { userId: string; role: UserRole },
  ) {
    const result = await this.findOwn(id, caller);

    const follow_up_required =
      dto.follow_up_required ?? result.follow_up_required;
    const follow_up_date = dto.follow_up_date ?? result.follow_up_date;
    this.checkFollowUp(follow_up_required, follow_up_date);

    await this.resultRepository.update(
      { id: result.id },
      {
        ...dto,
        follow_up_date: follow_up_required ? follow_up_date : null,
      },
    );

    return this.findOne(id, caller);
  }

  async remove(id: string, caller: { userId: string; role: UserRole }) {
    if (caller.role === UserRole.SUPER_ADMIN) {
      const result = await this.findOne(id, caller);
      return this.resultRepository.remove(result);
    }
    const result = await this.findOwn(id, caller);
    return this.resultRepository.remove(result);
  }
}
