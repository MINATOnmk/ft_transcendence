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
  @OneToOne(() => User, user => user.doctor, { onDelete: 'CASCADE' })
  @JoinColumn({ name: "user_id" })
  user: Relation<User>;

  @Column({ type: "uuid", nullable: true })
  specialty_id: string;
  @ManyToOne(() => Specialties, (specialty) => specialty.doctors, { onDelete: 'SET NULL' })
  @JoinColumn({ name: "specialty_id" })
  specialty: Relation<Specialties>;

  @Column({ type: "uuid", nullable: false })
  clinic_id: string;
  @ManyToOne(() => Clinic, (clinic) => clinic.doctors, { onDelete: 'CASCADE' })
  @JoinColumn({ name: "clinic_id" })
  clinic: Relation<Clinic>;

  @Column({ type: "varchar", nullable: true  })
  first_name: string;

  @Column({ type: "varchar", nullable: true  })
  last_name: string;

  @Column({ type: "varchar", nullable: true  })
  phone: string;

  @Column({ type: "varchar", unique: true, nullable: true  })
  cin: string;


  // hadchi li zedt---------------------------------------------------------------
  @Column({ type: "varchar", nullable: true  })
  language: string;

  @Column({ type: "varchar", nullable: true  })
  education: string;

  @Column({type: "varchar", nullable: true })
  about: string;
  //------------------------------------------------------------------------------

  @Column({ type: "text", nullable: true  })
  bio: string;

  @Column({ type: "varchar", nullable: true  })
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
