import {
  Column,
  Entity,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from "typeorm";
import { Clinic } from "../../clinic/entities/clinic.entity.js";
import { Doctor } from "../../doctor/entities/doctor.entity.js";

@Entity()
export class Specialties {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: "varchar", nullable: false, unique: true })
  name: string;

  @OneToMany(() => Doctor, (doctor) => doctor.specialty)
  doctors: Relation<Doctor[]>;

  @ManyToMany(() => Clinic, (clinic) => clinic.specialties)
  clinics: Relation<Clinic[]>;
}
