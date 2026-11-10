import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChatService } from './chat.service.js';
import { ChatController } from './chat.controller.js';
import { ChatGateway } from './chat.gateway.js';
import { Chat } from './entities/chat.entity.js';
import { Message } from './entities/message.entity.js';
import { User } from '@/users/entities/user.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Chat, Message,User])],
  controllers: [ChatController],
  providers: [ChatService, ChatGateway],
})
export class ChatModule {}