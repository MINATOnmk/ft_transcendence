import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  type Relation,
  OneToOne,
} from "typeorm";
import { Session } from "../../session/entities/session.entity.js";
import { PatientEntity } from "../../patient/entities/patient.entity.js";
import { SuperUser } from "../../super-users/entities/super-user.entity.js";
import { UserRole } from "@/common/enums/role.enum.js";
import { WorkingHourEmployee } from "@/working-hours/entities/working-hour-employee.entity.js";
import { Doctor } from "@/doctor/entities/doctor.entity.js";
import { Reception } from "@/reception/entities/reception.entity.js";
import { ClinicAdmin } from "@/clinic-admin/entities/clinic-admin.entity.js";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", unique: true })
  email: string;

  @Column({
    name: "google_id",
    type: "varchar",
    unique: true,
    nullable: true,
    select: false,
  })
  googleId: string | null;

  @Column({ type: "varchar", nullable: true, select: false })
  password?: string | null;

  @Column({
    type: "enum",
    enum: UserRole,
    default: UserRole.PATIENT,
  })
  role: UserRole;

  @Column({
    name: "two_factor_enabled",
    type: "boolean",
    default: false,
  })
  twoFactorEnabled: boolean;

  @Column({
    name: "two_factor_secret",
    type: "varchar",
    nullable: true,
    select: false,
  })
  twoFactorSecret: string | null;

  @Column({
    name: "two_factor_pending_secret",
    type: "varchar",
    nullable: true,
    select: false,
  })
  twoFactorPendingSecret: string | null;

  @Column({ name: "two_factor_setup_expires_at", type: "timestamptz", nullable: true, select: false })
  twoFactorSetupExpiresAt: Date | null;

  @Column({ name: "two_factor_challenge_id", type: "uuid", nullable: true, select: false })
  twoFactorChallengeId: string | null;

  @Column({
    name : 'pinned_contacts',
    type : 'text',
    array: true,
    default : [],
  })
  pinnedContacts: string[];
  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany("Session", "user")
  sessions: Relation<Session>[];

  @OneToOne(() => PatientEntity, (patient) => patient.user)
  patient: Relation<PatientEntity>;

  @OneToOne(() => SuperUser, (superUser) => superUser.user)
  superUser: Relation<SuperUser>;

  @OneToMany(
    () => WorkingHourEmployee,
    (workingHourEmployee) => workingHourEmployee.employee,
  )
  working_hours_employee: Relation<WorkingHourEmployee>[];

  @OneToOne(() => Doctor, (doctor) => doctor.user)
  doctor: Relation<Doctor>;

  @OneToOne(() => Reception, (reception) => reception.user)
  reception: Relation<Reception>;

  @OneToOne(() => ClinicAdmin, (clinicAdmin) => clinicAdmin.user)
  clinicAdmin: Relation<ClinicAdmin>;
}
