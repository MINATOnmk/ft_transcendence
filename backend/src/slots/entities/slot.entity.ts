import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Booking } from "../../booking/entities/booking.entity.js";
import { OneToOne } from "typeorm/browser";



@Entity('slots')
export class Slot {
    
    @OneToOne(() => Booking)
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

    @CreateDateColumn({name:'created_at',type:'timestamp'})
    created_at:Date;
    
    @UpdateDateColumn({name:'updated_at',type:'timestamp'})
    updated_at:Date;
}
