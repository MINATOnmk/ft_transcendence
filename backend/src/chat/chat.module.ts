import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChatService } from './chat.service.js';
import { ChatController } from './chat.controller.js';
import { ChatGateway } from './chat.gateway.js';
import { Chat } from './entities/chat.entity.js';
import { Message } from './entities/message.entity.js';
import { User } from '@/users/entities/user.entity.js';
import { Doctor } from '@/doctor/entities/doctor.entity.js';
import { Reception } from '@/reception/entities/reception.entity.js';
import { ClinicAdmin } from '@/clinic-admin/entities/clinic-admin.entity.js';
import { Clinic } from '@/clinic/entities/clinic.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Chat, Message, User, Doctor, Reception, ClinicAdmin, Clinic])], // later add new tables
  controllers: [ChatController],
  providers: [ChatService, ChatGateway],
})
export class ChatModule {}