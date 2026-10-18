import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  CreateDateColumn, 
  ManyToOne, 
  JoinColumn, 
  Index,
} from 'typeorm';
import { User } from '../../users/entities/user.entity.js';

@Entity('session')
export class Session {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column({ unique: true })
  tokenHash: string;

  @Column()
  expiresAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne('User', 'session', 
    { onDelete: 'CASCADE', 
  })

  @JoinColumn({ name: 'userId' })
  user: User; // 👈 Prevents runtime emission of 'User'

  @Column()
  userId: string;
}