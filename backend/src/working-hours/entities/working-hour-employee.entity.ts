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
import { User } from "../../users/entities/user.entity.js";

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
export class WorkingHourEmployee {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: 'uuid' })
  clinic_id: string;
  @ManyToOne(() => Clinic, clinic => clinic.working_hours_employee, { onDelete: 'CASCADE' })
  @JoinColumn({ name: "clinic_id" })
  clinic: Relation<Clinic>;

  @Column({ type: 'uuid' })
  user_id: string;
  @ManyToOne(() => User, user => user.working_hours_employee, { onDelete: 'CASCADE' })
  @JoinColumn({ name: "user_id" })
  employee: Relation<User>;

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
