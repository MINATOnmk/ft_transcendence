import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { Chat } from './chat.entity.js';
import { User } from '../../users/entities/user.entity.js';

@Entity('messages') 
export class Message {
  
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: 'text' })
  message: string;
  
    @Column({ name: 'is_read', type: 'boolean', default: false })
    isRead: boolean;




  @ManyToOne(() => Chat, (chat) => chat.messages, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'chat_id' })
  chat: Relation<Chat>;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  sender: User;

  @CreateDateColumn()
  created_at: Date;
  
  @UpdateDateColumn()
  updated_at: Date;
}