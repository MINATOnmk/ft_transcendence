import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserRole } from "../enums/role.enum.js";
import { Doctor } from "@/doctor/entities/doctor.entity.js";
import { Reception } from "@/reception/entities/reception.entity.js";
import { ClinicAdmin } from "@/clinic-admin/entities/clinic-admin.entity.js";
import { Clinic } from "@/clinic/entities/clinic.entity.js";
import { Booking } from "@/booking/entities/booking.entity.js";
import { PatientEntity } from "@/patient/entities/patient.entity.js";

export type AuthUser = { userId: string; role: UserRole };

@Injectable()
export class ClinicAccessService {
  constructor(
    @InjectRepository(Doctor) private readonly doctors: Repository<Doctor>,
    @InjectRepository(Reception)
    private readonly receptions: Repository<Reception>,
    @InjectRepository(ClinicAdmin)
    private readonly admins: Repository<ClinicAdmin>,
    @InjectRepository(Clinic) private readonly clinics: Repository<Clinic>,
    @InjectRepository(Booking) private readonly bookings: Repository<Booking>,
    @InjectRepository(PatientEntity)
    private readonly patients: Repository<PatientEntity>,
  ) {}

  // The clinic a staff member works in, or null.
  async getStaffClinicId(user: AuthUser): Promise<string | null> {
    if (user.role === UserRole.DOCTOR) {
      return (
        (await this.doctors.findOneBy({ user_id: user.userId }))?.clinic_id ??
        null
      );
    }
    if (user.role === UserRole.RECEPTION_EMPLOYEE) {
      return (
        (await this.receptions.findOneBy({ user_id: user.userId }))
          ?.clinic_id ?? null
      );
    }
    if (user.role === UserRole.CLINIC_ADMIN) {
      const admin = await this.admins.findOneBy({ user_id: user.userId });
      if (!admin) return null;
      return (
        (await this.clinics.findOneBy({ clinic_Admin_id: admin.id }))?.id ??
        null
      );
    }
    return null;
  }

  // The clinic_admin row id of the logged-in clinic admin.
  async getAdminProfileId(user: AuthUser): Promise<string | null> {
    return (await this.admins.findOneBy({ user_id: user.userId }))?.id ?? null;
  }

  async assertSelfOrSuper(user: AuthUser, adminId: string): Promise<void> {
    if (user.role === UserRole.SUPER_ADMIN) return;
    if ((await this.getAdminProfileId(user)) !== adminId) {
      throw new ForbiddenException("You can only access your own profile");
    }
  }

  // 403 unless the caller is super admin or works in this clinic.
  async assertClinic(user: AuthUser, clinicId: string): Promise<void> {
    if (user.role === UserRole.SUPER_ADMIN) return;
    const own = await this.getStaffClinicId(user);
    if (!own || own !== clinicId) {
      throw new ForbiddenException("You can only manage your own clinic");
    }
  }

  // 403 unless the employee (doctor or receptionist user id) works in this clinic.
  async assertEmployeeInClinic(
    employeeUserId: string,
    clinicId: string,
  ): Promise<void> {
    const doctor = await this.doctors.findOneBy({ user_id: employeeUserId });
    const reception = await this.receptions.findOneBy({
      user_id: employeeUserId,
    });
    const employeeClinic = doctor?.clinic_id ?? reception?.clinic_id;
    if (employeeClinic !== clinicId) {
      throw new ForbiddenException(
        "This employee does not work in this clinic",
      );
    }
  }

  // 403 unless the caller may see/edit this patient's data.
  async assertCanAccessPatient(
    user: AuthUser,
    patientId: string,
  ): Promise<void> {
    if (user.role === UserRole.SUPER_ADMIN) return;

    const patient = await this.patients.findOneBy({ id: patientId });
    if (!patient) throw new NotFoundException("Patient not found");

    if (user.role === UserRole.PATIENT) {
      if (patient.user_id === user.userId) return;
      throw new ForbiddenException("You can only access your own data");
    }

    // staff: the patient must have a booking in the staff member's clinic
    const clinicId = await this.getStaffClinicId(user);
    const hasBookingHere =
      !!clinicId &&
      (await this.bookings.exists({
        where: { patient_id: patientId, slot: { clinic_id: clinicId } },
      }));
    if (!hasBookingHere) {
      throw new ForbiddenException(
        "This patient has no appointment in your clinic",
      );
    }
  }
}
