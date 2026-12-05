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

@Entity()
export class Reception {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid", unique: true, nullable: false })
  user_id: string;
  @OneToOne(() => User, user => user.reception, { onDelete: 'CASCADE' })
  @JoinColumn({ name: "user_id" })
  user: Relation<User>;

  @Column({ type: "uuid", nullable: false })
  clinic_id: string;
  @ManyToOne(() => Clinic, (clinic) => clinic.receptions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: "clinic_id" })
  clinic: Relation<Clinic>;

  @Column({ type: "varchar", nullable: true })
  first_name: string;

  @Column({ type: "varchar", nullable: true })
  last_name: string;

  @Column({ type: "varchar", nullable: true })
  phone: string;

  @Column({ type: "varchar", unique: true, nullable: true })
  cin: string;

  @Column({ type: "varchar", nullable: true })
  photo_url: string;

  @Column({ type: "boolean", nullable: true, default: true }) 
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
//   is_active boolean [default: true]
//   created_at timestamp
//   updated_at timestamp
