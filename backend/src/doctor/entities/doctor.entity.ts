import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  type Relation,
} from "typeorm";
import { Clinic } from "../../clinic/entities/clinic.entity.js";
import { User } from "../../users/entities/user.entity.js";
import { Specialties } from "../../specialties/entities/specialty.entity.js";

@Entity()
export class Doctor {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  user_id: string;
  @OneToOne(() => User)
  @JoinColumn({ name: "user_id" })
  user: Relation<User>;

  @Column({ type: "uuid" })
  specialty_id: string;
  @ManyToOne(() => Specialties, (specialty) => specialty.doctors)
  @JoinColumn({ name: "specialty_id" })
  specialty: Relation<Specialties>;

  @Column({ type: "uuid" })
  clinic_id: string;
  @ManyToOne(() => Clinic, (clinic) => clinic.doctors)
  @JoinColumn({ name: "clinic_id" })
  clinic: Relation<Clinic>;

  @Column({ type: "varchar" })
  first_name: string;

  @Column({ type: "varchar" })
  last_name: string;

  @Column({ type: "varchar" })
  phone: string;

  @Column({ type: "varchar", unique: true })
  cin: string;


  // hadchi li zedt---------------------------------------------------------------
  @Column({ type: "varchar" })
  language: string;

  @Column({ type: "varchar" })
  education: string;

  @Column({type: "varchar"})
  about: string;
  //------------------------------------------------------------------------------

  @Column({ type: "text" })
  bio: string;

  @Column({ type: "varchar" })
  photo_url: string;

  @Column({ type: "boolean", default: true })
  is_active: boolean;

  @CreateDateColumn()
  created_at: Date;
  @UpdateDateColumn()
  updated_at: Date;
}

//   id integer [primary key]
//   user_id integer [not null, unique]
//   clinic_id integer [not null]
//   first_name varchar
//   last_name varchar
//   phone varchar
//   cin varchar [unique]
//   bio text
//   photo_url varchar
//   is_active boolean [default: true]
//   specialty_id integer [not null]
//   created_at timestamp
//   updated_at timestamp
