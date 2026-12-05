import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  type Relation,
} from "typeorm";
import { Result } from "./result.entity.js";

@Entity("result_attachments")
export class ResultAttachment {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid" })
  result_id: string;
  @ManyToOne(() => Result, (result) => result.attachments, { onDelete: "CASCADE" })
  @JoinColumn({ name: "result_id" })
  result: Relation<Result>;

  @Column({ type: "varchar" })
  file_url: string;

  @Column({ type: "varchar", nullable: true })
  file_type: string | null;

  @Column({ type: "varchar", nullable: true })
  title: string | null;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;

  @UpdateDateColumn({ type: "timestamp" })
  updated_at: Date;
}
