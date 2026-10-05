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

type HourString = `${string}:${string}`;

@Entity()
export class WorkingHourEmployee {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: 'uuid' })
  clinic_id: string;
  @ManyToOne(() => Clinic, clinic => clinic.working_hours_employee)
  @JoinColumn({ name: "clinic_id" })
  clinic: Relation<Clinic>;

//   @Column({ type: 'uuid' })
//   user_id: string;
//   @ManyToOne(() => User, (user) => user.working_hours)
//   @JoinColumn({ name: "user_id" })
//   employee: Relation<User>;

  @Column({ type: "varchar" })
  day_of_week: string;

  @Column({ type: "varchar" })
  start_time: HourString;

  @Column({ type: "varchar" })
  end_time: HourString;

  @Column({ type: "boolean" })
  is_working: boolean;

<<<<<<< HEAD
  @CreateDateColumn({ type: "date" })
  created_at: Date;

  @UpdateDateColumn({ type: "date" })
=======
  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
>>>>>>> main
  updated_at: Date;
}
