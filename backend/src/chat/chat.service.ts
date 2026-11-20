import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateChatDto } from './dto/create-chat.dto.js';
import { Chat } from './entities/chat.entity.js';
import { Message } from './entities/message.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In , Not } from 'typeorm';
import { User } from '@/users/entities/user.entity.js';
import { tr } from '@faker-js/faker';
// import { User } from '@/users/entities/user.entity.js';


@Injectable()
export class ChatService {

  constructor (
    @InjectRepository(Chat)
    private chatRepository : Repository<Chat>,
    
    @InjectRepository(Message)
    private messageRepository : Repository<Message>,
    
    @InjectRepository(User) 
    private userRepository: Repository<User>,
  ){}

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
    const saved = await this.messageRepository.save(newMessage);
    // Bump the chat's updated_at so sidebar sorts correctly
    await this.chatRepository.update({ id: chatID }, { updated_at: new Date() } as any);
    // Re-fetch with relations so the frontend gets sender info
    return await this.messageRepository.findOne({
      where: { id: saved.id },
      relations: { sender: true, chat: true },
    });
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

  const user = await this.userRepository.findOne({ 
      where: { id: userID } 
  });

  if (!user)
      return null;

  if (!user.pinnedContacts || user.pinnedContacts.length === 0) {
    return [];
    }
  const pinnedContacts = await this.userRepository.find({
    where : {
        id: In(user.pinnedContacts)
     }
  })
  return pinnedContacts
  }

  async pinContact(userID : string, targetUserID : string) { // add to friends list
    
    const user = await this.userRepository.findOne({ 
      where: { id: userID } 
    });
  
    if (!user) {
      return null
    }

    if (!user.pinnedContacts) {
      user.pinnedContacts = [];
    }

    if (!user.pinnedContacts.includes(targetUserID))
    {
      user.pinnedContacts.push(targetUserID);
      await this.userRepository.save(user);
    }
  return { success: true, message: 'contact pinned successfully' };  
}

  async unpinContact(userID : string , targetUserID : string) {// remove from  friends list
    const user = await this.userRepository.findOne({ 
      where: { id: userID } 
    });
  
    if (!user) {
      return null
    }
    if (!user.pinnedContacts) {
      user.pinnedContacts = [];
    }
    user.pinnedContacts =user.pinnedContacts.filter((id) => id != targetUserID) ;

    await this.userRepository.save(user);

  return { success: true, message: 'contact unpinned successfully' };  
}


  // --- security  / helper ---
  // verifyChatAccess later 
  async verifyChatAccess(chatID: string, senderId: string): Promise<boolean> {
    const chat = await this.chatRepository.findOne({ 
       where: [
        { id: chatID, user_1: { id: senderId } }, 
        { id: chatID, user_2: { id: senderId } }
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


// 1. Group unread messages by chat (For the specific numbers in the sidebar)
  async getUnreadMessagesCount(userId: string) {
    const unread = await this.messageRepository
      .createQueryBuilder('message')
      .innerJoin('message.chat', 'chat')
      .select('chat.id', 'chatId')
      .addSelect('COUNT(message.id)', 'count')
      .where('(chat.user_id_1 = :userId OR chat.user_id_2 = :userId)', { userId })
      .andWhere('message.user_id != :userId', { userId })
      .andWhere('message.is_read = :isRead', { isRead: false })
      .groupBy('chat.id')
      .getRawMany();

    return unread;
  }

  // 2. Clear the red badges when the chat is opened
  async markChatAsRead(chatID: string, userId: string) {
  
    const chat = await this.chatRepository.findOne({
      where : {id : chatID } , 
    }) ;
    await this.messageRepository.update(
      {
        chat : {id : chatID}
        , sender : {id : Not(userId)}
        ,isRead : false
      }, 
      { 
        isRead : true
      }
    );
  }



// 3. Helper to find who receives the notification
  async getChatReceiverId(chatID: string, senderId: string): Promise<string | null> {
    const chat = await this.chatRepository.findOne({
      where : {id : chatID } , 
      relations : { user_1 : true , user_2 : true}
    }) ;

    if (!chat) return null;

    if (chat.user_1.id === senderId ) return chat.user_2.id ;
    if (chat.user_2.id === senderId ) return chat.user_1.id ;

    return null;

  }

}

