import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  OneToMany, 
  CreateDateColumn, 
  UpdateDateColumn,
  Relation // 👈 Import Relation
} from 'typeorm';
import { Session } from '../../session/entities/session.entity.js';
// import  { RefreshToken } from '../../auth/Entity/refresh-token.entity.js'; 

export enum UserRole {
  PATIENT = 'patient',
  DOCTOR = 'doctor',
  CLINIC_ADMIN = 'clinic_admin',
  SUPER_ADMIN = 'super_admin',
  RECEPTION_EMPLOYEE = 'reception_employe',
}


@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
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
} 