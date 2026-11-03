import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Booking } from "../../booking/entities/booking.entity.js";

@Index(
  'idx_unique_doctor_slot',
  ['doctor_id', 'date', 'start_time', 'end_time'],
  { unique: true },
)
@Entity('slots')
export class Slot {
    
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column({type:'uuid'})
    clinic_id:string;

    @Column({type:'uuid'})
    doctor_id:string;

    @Column({type:'date'})
    date:string;

    @Column({type:'varchar',length:5})
    start_time:string;

    @Column({type:'varchar',length:5})
    end_time:string;

    @OneToMany(() => Booking, (booking) => booking.slot)
    booking: Booking[];

    @CreateDateColumn({name:'created_at',type:'timestamp'})
    created_at:Date;
    
    @UpdateDateColumn({name:'updated_at',type:'timestamp'})
    updated_at:Date;
}
