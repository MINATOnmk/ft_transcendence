import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  type Relation,
} from "typeorm";
import { Booking } from "@/booking/entities/booking.entity.js";
import { Doctor } from "@/doctor/entities/doctor.entity.js";
import { ResultAttachment } from "./result-attachment.entity.js";

@Entity("results")
export class Result {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid", unique: true })
  booking_id: string;
  @OneToOne(() => Booking, (booking) => booking.result, { onDelete: "CASCADE" })
  @JoinColumn({ name: "booking_id" })
  booking: Relation<Booking>;

  @Column({ type: "uuid", nullable: true })
  doctor_id: string | null;
  @ManyToOne(() => Doctor, { nullable: true, onDelete: "SET NULL" })
  @JoinColumn({ name: "doctor_id" })
  doctor: Relation<Doctor> | null;

  @Column({ type: "text", nullable: true })
  symptoms: string | null;

  @Column({ type: "text", nullable: true })
  diagnosis: string | null;

  @Column({ type: "text", nullable: true })
  treatment: string | null;

  @Column({ type: "text", nullable: true })
  prescription: string | null;

  @Column({ type: "text", nullable: true })
  recommendations: string | null;

  @Column({ type: "text", nullable: true })
  lab_tests_requested: string | null;

  @Column({ type: "boolean", default: false })
  follow_up_required: boolean;

  @Column({ type: "date", nullable: true })
  follow_up_date: string | null;

  @OneToMany(() => ResultAttachment, (attachment) => attachment.result)
  attachments: Relation<ResultAttachment[]>;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;

  @UpdateDateColumn({ type: "timestamp" })
  updated_at: Date;
}
