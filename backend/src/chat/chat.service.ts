import { Injectable } from '@nestjs/common';
import { CreateChatDto } from './dto/create-chat.dto.js';
import { UpdateChatDto } from './dto/update-chat.dto.js';
import { Chat } from './entities/chat.entity.js';
import { Message } from './entities/message.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';


@Injectable()
export class ChatService {

  constructor (
    @InjectRepository(Chat)
    private chatRepository : Repository<Chat>,
    
    @InjectRepository(Message)
    private messageRepository : Repository<Message>,
  ) {}

  // --- core messaging  ---

  async creatChat(userID1 : string, userID2 : string) // this function for creat a new chat
  {
    // check if the chat already exist
    const existingChat = await this.chatRepository.findOne({
      where : [
        { user_1 : {id : userID1}, user_2 : {id : userID2} }, 
        { user_1 : {id : userID2}, user_2 : {id : userID1} }, 
      ]
      
    });
    if (existingChat)
      return existingChat;
    // creat new chat with the id of reception and doctor
    const newChat = this.chatRepository.create (
    {
       user_1 : {id : userID1}, 
       user_2 : {id : userID2} , 
    }
  );
    // creat the chat in the database
    return await this.chatRepository.save(newChat);
  }

async saveMessage(chatID: string, senderId: string, message: string) 
{
  // creat the new meessga
  const newMessage = this.messageRepository.create({
      message: message,
      sender: { id: senderId },
      chat: { id: chatID } 
    });

    // 2. Database Commit: Write it straight to PostgreSQL
    return await this.messageRepository.save(newMessage);
}
  
  
async getMessages(chatID: string) {
    return await this.messageRepository.find({
      where: { 
        chat: { id: chatID } 
      },
      relations: {
        sender : true
      }, 
      order: { 
        created_at: 'ASC'
      }
    });
  }
  // --- friend list ---  

  async getPinnedContacts(userID : string) { // get the friends list

  }

  async pinContact(userID : string, targetUserID : string) { // add to friends list
    
  }

  async unpinContact(userID : string , targetUserID : string) {// remove from  friends list
    
  }

  // --- security  / helper ---
  // verifyChatAccess later 
  async verifyChatAccess(chatID : string, senderId : string) :Promise<boolean>
  {
    const chat = await this.chatRepository.findOne({
       where : [
        { user_1 : {id : senderId}} , 
        { user_2 : {id : senderId}}
       ] 
   });

    return !!chat; 
  }
  async getLatestChats(userId: string) { // fecth the chats sorted by the time of each one
  
    return await this.chatRepository.find ({
      where : [
        {user_1 : {id : userId} },
        {user_2 : {id : userId} },
      ]
      ,relations: {
        user_1 : true,
        user_2 : true
      },
      order : {
        updated_at : 'DESC'
      }
    })
  }
  }

