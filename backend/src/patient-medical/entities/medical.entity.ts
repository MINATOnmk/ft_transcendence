import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  type Relation,
} from 'typeorm';

import { PatientEntity } from '../../patient/entities/patient.entity.js';

@Entity('patient_medical_profiles')
export class MedicalEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // for OneToOne relationship

  @Column({ type: 'uuid', unique: true })
  patient_id: string;

  @OneToOne(() => PatientEntity, (patient) => patient.medicalProfile, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'patient_id' }) // foriengKey
 
  patient: Relation<PatientEntity>;
  //------------------------------------

  @Column({ type: 'varchar', nullable: true })
  blood_type: string | null;

  @Column({ type: 'text', nullable: true })
  allergies: string | null;

  @Column({ type: 'text', nullable: true })
  medical_history: string | null;

  @Column({ type: 'text', nullable: true })
  chronic_conditions: string | null;

  @Column({ type: 'text', nullable: true })
  current_medications: string | null;

  @Column({ type: 'text', nullable: true })
  emergency_medical_notes: string | null;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;
}
