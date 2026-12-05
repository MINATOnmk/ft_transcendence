import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
//   ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
  UpdateDateColumn,
} from "typeorm";
import { Clinic } from "../../clinic/entities/clinic.entity.js";

type hourString = `${string}:${string}`;



enum weekDays {
    MONDAY="Monday",
    TUESDAY="Tuesday",
    WEDNESDAY="Wednesday",
    THURSDAY="Thursday",
    FRIDAY="Friday",
    SATURDAY="Saturday",
    SUNDAY="Sunday",
}

@Entity()
export class WorkingHourClinic {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: 'uuid' })
  clinic_id: string;
  @ManyToOne(() => Clinic, (clinic) => clinic.working_hours, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'clinic_id' })
  clinic: Relation<Clinic>

  @Column({ type: "enum", enum: weekDays, default: weekDays.MONDAY, nullable: true })
  day_of_week: string;

  @Column({ type: "varchar", nullable: true })
  start_time: hourString;

  @Column({ type: "varchar", nullable: true })
  end_time: hourString;

  @Column({ type: "boolean", nullable: true })
  is_working: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

//   id integer [primary key]
//   clinic_id integer [not null]
//   day_of_week integer
//   start_time time
//   end_time time
//   is_working bool
//   created_at timestamp
//   updated_at timestamp
