import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  type Relation,
} from "typeorm";
import { Clinic } from "./clinic.entity.js";

@Entity()
export class Cities {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @OneToMany(() => Clinic, (clinic) => clinic.city)
  clinics: Relation<Clinic[]>;

  @Column({ type: "varchar", unique: true })
  name: string;

  @Column({ type: "varchar" })
  region: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
