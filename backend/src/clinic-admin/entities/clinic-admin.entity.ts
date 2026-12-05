import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  //   OneToOne,
  PrimaryGeneratedColumn,
  type Relation,
  UpdateDateColumn,
} from "typeorm";
import { Clinic } from "../../clinic/entities/clinic.entity.js";
import { User } from "../../users/entities/user.entity.js";

enum register_status {
  PENDING = "pending_registration",
  FINISH = "finish_registration",
}

@Entity()
export class ClinicAdmin {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid", unique: true })
  user_id: string;
  @OneToOne(() => User, user => user.clinicAdmin, { onDelete: 'CASCADE' })
  @JoinColumn({ name: "user_id" })
  user: Relation<User>;

  @OneToOne(() => Clinic, (clinic) => clinic.created_by)
  clinic: Relation<Clinic>;

  @Column({ type: "varchar", nullable: true  })
  first_name: string;

  @Column({ type: "varchar", nullable: true  })
  last_name: string;

  @Column({ type: "varchar", nullable: true  })
  phone: string;

  @Column({ type: "varchar", unique: true, nullable: true  })
  cin: string;

  @Column({ type: "varchar", nullable: true  })
  photo_url: string;

  @Column({
    type: "enum",
    enum: register_status,
    default: register_status.PENDING,
  })
  status: register_status;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

//   id integer [primary key]
//   user_id integer [not null, unique]
//   first_name varchar
//   last_name varchar
//   phone varchar
//   cin varchar [unique]
//   photo_url varchar
//   status varchar [default: 'pending_registration']
//   created_at timestamp
//   updated_at timestamp
