import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Booking } from "../../booking/entities/booking.entity.js";
import { Doctor } from "@/doctor/entities/doctor.entity.js";
import { Clinic } from "@/clinic/entities/clinic.entity.js";
type hourString = `${string}:${string}`;
@Index(
  'idx_unique_doctor_slot',
  ['doctor_id', 'date', 'start_time', 'end_time'],
  { unique: true },
)
@Entity('slots')
export class Slot {
    
    @PrimaryGeneratedColumn('uuid')
    id:string;
    
    @ManyToOne(() => Clinic, { nullable: true, onDelete: 'SET NULL' })
    @JoinColumn({ name: 'clinic_id' })
    clinic: Clinic | null;

    @Column({ type: 'uuid', nullable: true })
    clinic_id: string | null;

    @ManyToOne(() => Doctor, { nullable: true, onDelete: 'SET NULL' })
    @JoinColumn({name:'doctor_id'})
    doctor: Doctor | null;

    @Column({ type: 'uuid', nullable: true })
    doctor_id: string | null;

    @Column({type:'date'})
    date:string;

    @Column({type:'varchar',nullable:true})
    start_time:hourString;

    @Column({type:'varchar',nullable:true})
    end_time:hourString;

    @OneToMany(() => Booking, (booking) => booking.slot)
    booking: Booking[];

    @CreateDateColumn({name:'created_at',type:'timestamp'})
    created_at:Date;
    
    @UpdateDateColumn({name:'updated_at',type:'timestamp'})
    updated_at:Date;
}
