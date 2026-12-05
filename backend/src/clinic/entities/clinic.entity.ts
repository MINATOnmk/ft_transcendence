import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  type Relation,
} from "typeorm";
import { ClinicAdmin } from "../../clinic-admin/entities/clinic-admin.entity.js";
import { WorkingHourClinic } from "../../working-hours/entities/working-hour-clinic.entity.js";
import { WorkingHourEmployee } from "../../working-hours/entities/working-hour-employee.entity.js";
import { Doctor } from "../../doctor/entities/doctor.entity.js";
import { Reception } from "../../reception/entities/reception.entity.js";
import { Cities } from "./cities.entity.js";
import { Specialties } from "../../specialties/entities/specialty.entity.js";

enum clinicStatus {
  ACTIVE = "active",
  CLOSED = "closed",
}

@Entity()
export class Clinic {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid", nullable: false })
  clinic_Admin_id: string;
  @OneToOne(() => ClinicAdmin, (admin) => admin.clinic, { onDelete: 'CASCADE' })
  @JoinColumn({ name: "clinic_Admin_id" })
  created_by: Relation<ClinicAdmin>;

  @OneToMany(() => WorkingHourClinic, (workingHours) => workingHours.clinic)
  working_hours: Relation<WorkingHourClinic[]>;
  @OneToMany(() => WorkingHourEmployee, (workingHours) => workingHours.clinic)
  working_hours_employee: Relation<WorkingHourEmployee[]>;

  @OneToMany(() => Doctor, (doctor) => doctor.clinic)
  doctors: Relation<Doctor[]>;

  @OneToMany(() => Reception, (reception) => reception.clinic)
  receptions: Relation<Reception[]>;

  @ManyToMany(() => Specialties, (specialties) => specialties.clinics)
  @JoinTable({
    name: "clinic_specialties",
    joinColumn: { name: "clinic_id" },
    inverseJoinColumn: { name: "specialty_id" },
  })
  specialties: Relation<Specialties[]>;

  @Column({ type: "varchar" })
  name: string;

  @Column({ type: "varchar" })
  description: string;

  @Column({ type: "varchar", nullable: true })
  logo_url?: string;

  @Column({ type: "varchar" })
  phone: string;

  @Column({ type: "uuid", nullable: false })
  city_id: string;
  @ManyToOne(() => Cities, (cities) => cities.clinics)
  @JoinColumn({ name: "city_id" })
  city: Cities;

  @Column({ type: "varchar" })
  address: string;

  @Column({ type: "decimal", default: 0 })
  latitude: number;

  @Column({ type: "decimal", default: 0 })
  longitude: number;

  @Column({ type: "varchar", nullable: true })
  website?: string;

  @Column({
    type: "enum",
    enum: clinicStatus,
    default: clinicStatus.ACTIVE,
  })
  status: clinicStatus;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

//   id integer [primary key]
//   clinic_Admin_id integer [not null]
//   name varchar
//   description varchar
//   logo_url varchar
//   phone varchar
//   city varchar
//   address varchar
//   latitude decimal(9,6)
//   longitude decimal(9,6)
//   website varchar
//   status varchar [default: 'active']
//   branch_id integer [not null]
//   created_at timestamp
//   updated_at timestamp
