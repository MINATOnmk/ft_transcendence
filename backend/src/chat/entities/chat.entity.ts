import { Check, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from "typeorm";
import type { Relation } from "typeorm";
import { User } from '../../users/entities/user.entity.js';
import { Message } from "./message.entity.js";

@Entity('chats')
@Unique('UQ_chats_pair', ['user_1', 'user_2'])
@Check('CHK_chats_pair_order', '"user_id_1" < "user_id_2"')
export class Chat {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id_1' })
    user_1: User;
    
    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id_2' })
    user_2: User;

    @OneToMany(() => Message, (message) => message.chat)
    messages: Relation<Message[]>;
    
    @CreateDateColumn()
    created_at: Date;
    
    @UpdateDateColumn()
    updated_at: Date;
}