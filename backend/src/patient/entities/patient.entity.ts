import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  type Relation,
  UpdateDateColumn,
} from "typeorm";
import { User } from "../../users/entities/user.entity.js";
import { MedicalEntity } from "../../patient-medical/entities/medical.entity.js";
import { Gender } from "../../common/enums/gender.enum.js";



@Entity("patients")
export class PatientEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  user_id: string;
  @OneToOne(() => User, (user) => user.patient, {
    nullable: false,
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "user_id" })
  user: Relation<User>;


  // relationships for medicalaPatient __________________________________________________________
  @OneToOne(() => MedicalEntity, (medical) => medical.patient, {
    cascade: false,
  })
  medicalProfile: MedicalEntity;

  //--------------------------------------------------------------------

  // collected at signup
  @Column({ name: "first_name", type: "varchar" })
  firstName: string;

  @Column({ name: "last_name", type: "varchar" })
  lastName: string;

  @Column({ type: "varchar", nullable: true })
  phone: string | null;

  // collected later in "Complete profile"
  @Column({ type: "varchar", unique: true, nullable: true })
  cin: string | null;

  @Column({ name: "date_of_birth", type: "date", nullable: true })
  dateOfBirth: string | null;

  @Column({ type: "enum", enum: Gender, nullable: true })
  gender: Gender | null;

  @Column({ type: "varchar", nullable: true })
  address: string | null;

  @Column({ name: "emergency_contact_phone", type: "varchar", nullable: true })
  emergencyContactPhone: string | null;

  @Column({ type: "varchar", nullable: true })
  photo_url: string | null;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date;
}
