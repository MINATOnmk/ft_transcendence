import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn, Index, type Relation } from "typeorm";
import { BookingStatus } from "../enums/booking-status.enum.js";
import { Slot } from "../../slots/entities/slot.entity.js";
import { PatientEntity } from "@/patient/entities/patient.entity.js";
import { Result } from "@/results/entities/result.entity.js";


@Entity('bookings')
@Index('idx_unique_active_slot',
     ['slot_id'], { unique: true, 
    where: `"status" <> 'CANCELLED'` }) 
export class Booking {
    @PrimaryGeneratedColumn('uuid')
    id:string;
    
    @ManyToOne(() => PatientEntity, { onDelete: 'CASCADE' }) 
    @JoinColumn({ name: 'patient_id' }) 
    patient: PatientEntity;

    @Column({type:'uuid'})
    patient_id:string;
    
    
    @ManyToOne(() => Slot, (slot) => slot.booking, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'slot_id' })
    slot: Slot;

    @Column({ type: 'uuid' })
    slot_id: string;

    @Column({type:'text',nullable:true})
    reason:string;

    @Column({type:'text',nullable:true})
    notes:string;

    @Column({type:'enum',
            enum: BookingStatus,
            default:BookingStatus.PENDING})
    status:BookingStatus;

    @Column({type:'uuid'})
    created_by:string;

    @Column({type:'uuid',nullable:true})
    cancelled_by:string | null;

    @Column({type:'text',nullable:true})
    cancellation_reason:string;

    @OneToOne(() => Result, (result) => result.booking)
    result: Relation<Result> | null;

    @CreateDateColumn({name:'created_at',type:'timestamp'})
    created_at:Date;

    @UpdateDateColumn({name:'updated_at',type:'timestamp'})
    updated_at:Date;
}
