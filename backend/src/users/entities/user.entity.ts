import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  OneToMany, 
  CreateDateColumn, 
  UpdateDateColumn,
  type Relation, // 👈 Import Relation
  OneToOne
} from 'typeorm';
import { Session } from '../../session/entities/session.entity.js';
import { Patient } from '../../patient/entities/patient.entity.js';
import { UserRole } from '../../auth/enums/role.enum.js';
import { SuperUser } from '../../super-users/entities/super-user.entity.js';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', unique: true })
  email: string;

  @Column({type: 'varchar', nullable: true, select: false })
  password?: string | null;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.PATIENT,
  })
  role: UserRole;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany('Session', 'user')
  sessions: Relation<Session>[];

  @OneToOne(() => Patient, (patient) => patient.user)
  patient: Relation<Patient>;

  @OneToOne(() => SuperUser, (superUser) => superUser.user)
  superUser: Relation<SuperUser>;
}

