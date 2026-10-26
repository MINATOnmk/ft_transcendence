import { IsOptional } from "class-validator";
import { Column, CreateDateColumn, Entity, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm/browser";
import { BookingStatus } from "../enums/booking-status.enum.js";
import { Slot } from "../../slots/entities/slot.entity.js";

@Entity('bookings')
export class Booking {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column({type:'uuid'})
    patient_id:string;

    @OneToOne(() => Slot)
    @Column({type:'uuid'})
    slot_id:string;

    @Column({type:'text',nullable:true})
    reason:string;

    @Column({type:'text',nullable:true})
    @IsOptional()
    notes:string;

    @Column({type:'enum',
            enum: BookingStatus,
            default:BookingStatus.PENDING})
    status:BookingStatus;

    @Column({type:'uuid'})
    created_by:string;

    @Column({type:'uuid',nullable:true})
    cancelled_by:string;

    @Column({nullable:true})
    @IsOptional()
    cancellation_reason:string;

    @CreateDateColumn({name:'created_at',type:'timestamp'})
    created_at:Date;

    @UpdateDateColumn({name:'updated_at',type:'timestamp'})
    updated_at:Date;
}
