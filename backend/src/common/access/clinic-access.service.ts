import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { In, MoreThanOrEqual, Repository } from "typeorm";
import moment from "moment-timezone";
import { UserRole } from "../enums/role.enum.js";
import { Doctor } from "@/doctor/entities/doctor.entity.js";
import { Reception } from "@/reception/entities/reception.entity.js";
import { ClinicAdmin } from "@/clinic-admin/entities/clinic-admin.entity.js";
import { Clinic } from "@/clinic/entities/clinic.entity.js";
import { Booking } from "@/booking/entities/booking.entity.js";
import { BookingStatus } from "@/booking/enums/booking-status.enum.js";
import { PatientEntity } from "@/patient/entities/patient.entity.js";

// the logged-in user, as the JWT guard puts it in req.user
export type AuthUser = { userId: string; role: UserRole };

@Injectable()
export class ClinicAccessService {
  constructor(
    @InjectRepository(Doctor)
    private readonly doctorRepository: Repository<Doctor>,

    @InjectRepository(Reception)
    private readonly receptionRepository: Repository<Reception>,

    @InjectRepository(ClinicAdmin)
    private readonly clinicAdminRepository: Repository<ClinicAdmin>,

    @InjectRepository(Clinic)
    private readonly clinicRepository: Repository<Clinic>,

    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,

    @InjectRepository(PatientEntity)
    private readonly patientRepository: Repository<PatientEntity>,
  ) {}

  // * jib staff
  async getStaffClinicId(user: AuthUser): Promise<string | null> {
    if (user.role === UserRole.DOCTOR) {
      const doctor = await this.doctorRepository.findOneBy({
        user_id: user.userId,
      });
      if (!doctor) {
        return null;
      }
      return doctor.clinic_id;
    }

    if (user.role === UserRole.RECEPTION_EMPLOYEE) {
      const reception = await this.receptionRepository.findOneBy({
        user_id: user.userId,
      });
      if (!reception) {
        return null;
      }
      return reception.clinic_id;
    }

    if (user.role === UserRole.CLINIC_ADMIN) {
      const admin = await this.clinicAdminRepository.findOneBy({
        user_id: user.userId,
      });
      if (!admin) {
        return null;
      }

      const clinic = await this.clinicRepository.findOneBy({
        clinic_Admin_id: admin.id,
      });
      if (!clinic) {
        return null;
      }
      return clinic.id;
    }

    return null;
  }

  // * jib profile id
  async getAdminProfileId(user: AuthUser): Promise<string | null> {
    const admin = await this.clinicAdminRepository.findOneBy({
      user_id: user.userId,
    });
    if (!admin) {
      return null;
    }
    return admin.id;
  }

  // * the clinic admin who owns this profile
  async assertSelfOrSuper(user: AuthUser, adminId: string): Promise<void> {
    if (user.role === UserRole.SUPER_ADMIN) {
      return ;
    }

    const myAdminId = await this.getAdminProfileId(user);
    if (myAdminId !== adminId) {
      throw new ForbiddenException("You can only access your own profile");
    }
  }

  // * 5ali staff li5damin fi clinic
  async assertClinic(user: AuthUser, clinicId: string): Promise<void> {
    if (user.role === UserRole.SUPER_ADMIN) {
      return;
    }

    const myClinicId = await this.getStaffClinicId(user);
    if (!myClinicId || myClinicId !== clinicId) {
      throw new ForbiddenException("You can only manage your own clinic");
    }
  }

  // * check role
  assertAccountRole(
    account: { role: UserRole } | null | undefined,
    expectedRole: UserRole,
  ): void {
    if (!account || account.role !== expectedRole) {
      throw new ForbiddenException(
        "This profile is not linked to the right type of account",
      );
    }
  }

  // * 5ali staff li5damin fi clinic (doctor or reception)
  async assertEmployeeInClinic(
    employeeUserId: string,
    clinicId: string,
  ): Promise<void> {
    let employeeClinicId: string | null = null;

    const doctor = await this.doctorRepository.findOneBy({
      user_id: employeeUserId,
    });

    if (doctor) {
      employeeClinicId = doctor.clinic_id;
    } else {
      const reception = await this.receptionRepository.findOneBy({
        user_id: employeeUserId,
      });
      if (reception) {
        employeeClinicId = reception.clinic_id;
      }
    }

    if (employeeClinicId !== clinicId) {
      throw new ForbiddenException(
        "This employee does not work in this clinic",
      );
    }
  }

  // * 5aliuser ixof patient 
  async assertCanAccessPatient(
    user: AuthUser,
    patientId: string,
  ): Promise<void> {
    if (user.role === UserRole.SUPER_ADMIN) {
      return;
    }

    const patient = await this.patientRepository.findOneBy({ id: patientId });
    if (!patient) {
      throw new NotFoundException("Patient not found");
    }

    if (user.role === UserRole.PATIENT) {
      if (patient.user_id !== user.userId) {
        throw new ForbiddenException("You can only access your own data");
      }
      return;
    }

    const myClinicId = await this.getStaffClinicId(user);
    if (!myClinicId) {
      throw new ForbiddenException(
        "This patient has no appointment in your clinic",
      );
    }

    const hasBookingInMyClinic = await this.bookingRepository.exists({
      where: { patient_id: patientId, slot: { clinic_id: myClinicId } },
    });
    if (!hasBookingInMyClinic) {
      throw new ForbiddenException(
        "This patient has no appointment in your clinic",
      );
    }
  }

  async assertCanReadMedicalRecord(
    user: AuthUser,
    patientId: string,
  ): Promise<void> {
    if (user.role === UserRole.SUPER_ADMIN) return;

    const today = moment.tz("Africa/Casablanca").format("YYYY-MM-DD");
    const withMe = { patient_id: patientId };
    const hasValidBooking =
      user.role === UserRole.DOCTOR &&
      (await this.bookingRepository.exists({
        where: [
          {
            ...withMe,
            status: In([BookingStatus.CHECKEDIN, BookingStatus.COMPLETED]),
            slot: { doctor: { user_id: user.userId } },
          },
          {
            ...withMe,
            status: BookingStatus.PENDING,
            slot: { doctor: { user_id: user.userId }, date: MoreThanOrEqual(today) },
          },
        ],
      }));
    if (!hasValidBooking) {
      throw new ForbiddenException(
        "You can only read the medical record of your own patients",
      );
    }
  }
}
