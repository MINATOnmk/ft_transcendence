import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

export enum ContactType {
  CLINIC_REQUEST = "clinic_request",
  REPORT = "report",
}

export enum ContactStatus {
  NEW = "new",
  RESOLVED = "resolved",
}

export enum ReportCategory {
  BUG = "bug",
  ACCOUNT = "account",
  CONTENT = "content",
  OTHER = "other",
}

@Entity("contact_messages")
export class ContactMessage {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "enum", enum: ContactType })
  type: ContactType;

  @Column({ length: 50 })
  first_name: string;

  @Column({ length: 50 })
  last_name: string;

  @Column({ length: 254 })
  email: string;

  @Column({ type: "varchar", length: 20, nullable: true })
  phone: string | null;

  // report only
  @Column({ type: "enum", enum: ReportCategory, nullable: true })
  category: ReportCategory | null;

  @Column({ type: "text" })
  message: string;

  @Column({ type: "enum", enum: ContactStatus, default: ContactStatus.NEW })
  status: ContactStatus;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
