import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { CreateChatDto } from './dto/create-chat.dto.js';
import { Chat } from './entities/chat.entity.js';
import { Message } from './entities/message.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In, Not } from 'typeorm';
import { User } from '@/users/entities/user.entity.js';
import { Doctor } from '@/doctor/entities/doctor.entity.js';
import { Reception } from '@/reception/entities/reception.entity.js';
import { ClinicAdmin } from '@/clinic-admin/entities/clinic-admin.entity.js';
import { Clinic } from '@/clinic/entities/clinic.entity.js';
import { UserRole } from '@/common/enums/role.enum.js';

@Injectable()
export class ChatService {

  constructor (
    @InjectRepository(Chat)
    private chatRepository : Repository<Chat>,
    
    @InjectRepository(Message)
    private messageRepository : Repository<Message>,
    
    @InjectRepository(User) 
    private userRepository: Repository<User>,

    @InjectRepository(Doctor)
    private doctorRepository: Repository<Doctor>,

    @InjectRepository(Reception)
    private receptionRepository: Repository<Reception>,

    @InjectRepository(ClinicAdmin)
    private clinicAdminRepository: Repository<ClinicAdmin>,

    @InjectRepository(Clinic)
    private clinicRepository: Repository<Clinic>,
  ){}

  // --- helper formatting --- later

  private formatUser(user: User): any {
    if (!user) return user;
    const profile = user.doctor || user.reception || user.clinicAdmin;
    return {
      id: user.id,
      email: user.email,
      role: user.role,
      firstName: profile?.first_name || '',
      lastName: profile?.last_name || '',
      avatar: profile?.photo_url || undefined,
    };
  }

  private formatChat(chat: Chat, lastMessage?: any): any {
    if (!chat) return chat;
    return {
      id: chat.id,
      user_1: this.formatUser(chat.user_1),
      user_2: this.formatUser(chat.user_2),
      lastMessage: lastMessage || null,
      created_at: chat.created_at,
      updated_at: lastMessage?.created_at || chat.updated_at,
    };
  }

  // --- clinic & role validation ---

  async getUserClinicAndRole(userId: string): Promise<{ clinicId: string | null; role: UserRole | string | null }> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });
    if (!user) {
      return { clinicId: null, role: null };
    }

    if (user.role === UserRole.DOCTOR) {
      const doctor = await this.doctorRepository.findOne({
        where: { user_id: userId },
      });
      return { clinicId: doctor?.clinic_id || null, role: UserRole.DOCTOR };
    }

    if (user.role === UserRole.RECEPTION_EMPLOYEE) {
      const reception = await this.receptionRepository.findOne({
        where: { user_id: userId },
      });
      return { clinicId: reception?.clinic_id || null, role: UserRole.RECEPTION_EMPLOYEE };
    }

    if (user.role === UserRole.CLINIC_ADMIN) {
      const admin = await this.clinicAdminRepository.findOne({
        where: { user_id: userId },
      });
      if (!admin) return { clinicId: null, role: UserRole.CLINIC_ADMIN };

      const clinic = await this.clinicRepository.findOne({
        where: { clinic_Admin_id: admin.id },
      });
      return { clinicId: clinic?.id || null, role: UserRole.CLINIC_ADMIN };
    }

    return { clinicId: null, role: user.role };
  }

  /**
   * Validates if two users can communicate:
   * 1. Both must belong to the exact same clinic.
   * 2. Both must have one of the 3 allowed roles: clinic_admin, doctor, reception_employe.
   * 3. Admin can talk with doctor and reception (only those 3, cannot talk with another admin).
   */
  async validateCanChat(user1Id: string, user2Id: string): Promise<boolean> {
    if (user1Id === user2Id) return false;

    const [u1, u2] = await Promise.all([
      this.getUserClinicAndRole(user1Id),
      this.getUserClinicAndRole(user2Id),
    ]);

    // 1. Both users must belong to the same clinic
    if (!u1.clinicId || !u2.clinicId || u1.clinicId !== u2.clinicId) {
      return false;
    }

    // 2. Only these 3 roles are allowed to communicate
    const allowedRoles: (UserRole | string)[] = [
      UserRole.CLINIC_ADMIN,
      UserRole.DOCTOR,
      UserRole.RECEPTION_EMPLOYEE,
    ];

    if (!allowedRoles.includes(u1.role as UserRole) || !allowedRoles.includes(u2.role as UserRole)) {
      return false;
    }

    // 3. Admin can talk with doctor and reception only (cannot talk with another admin)
    if (u1.role === UserRole.CLINIC_ADMIN && u2.role === UserRole.CLINIC_ADMIN) {
      return false;
    }

    return true;
  }

  // --- core messaging  ---

  async creatChat(userID1 : string, userID2 : string) // this function for creat a new chat
  {
    const canChat = await this.validateCanChat(userID1, userID2);
    if (!canChat) {
      throw new UnauthorizedException(
        'Users can only communicate with staff (admin, doctor, reception) in their own clinic.'
      );
    }

    // check if the chat already exist
    const existingChat = await this.chatRepository.findOne({
      where : [
        { user_1 : {id : userID1}, user_2 : {id : userID2} }, 
        { user_1 : {id : userID2}, user_2 : {id : userID1} }, 
      ],
      relations: {
        user_1: { doctor: true, reception: true, clinicAdmin: true },
        user_2: { doctor: true, reception: true, clinicAdmin: true },
      },
    });
    if (existingChat)
      return this.formatChat(existingChat);

    // creat new chat
    const newChat = this.chatRepository.create({
       user_1 : {id : userID1}, 
       user_2 : {id : userID2} , 
    });

    // creat the chat in the database
    const saved = await this.chatRepository.save(newChat);

    const reloaded = await this.chatRepository.findOne({
      where: { id: saved.id },
      relations: {
        user_1: { doctor: true, reception: true, clinicAdmin: true },
        user_2: { doctor: true, reception: true, clinicAdmin: true },
      },
    });

    return this.formatChat(reloaded!);
  }

  async saveMessage(chatID: string, senderId: string, message: string) 
  {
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

  async deleteMessage(chatId: string, messageId: string, userId: string) {
    const hasAccess = await this.verifyChatAccess(chatId, userId);
    if (!hasAccess) {
      throw new UnauthorizedException('You do not have access to this chat');
    }

    const message = await this.messageRepository.findOne({
      where: { id: messageId, chat: { id: chatId } },
      relations: { sender: true },
    });

    if (!message) {
      throw new NotFoundException('Message not found');
    }

    const userClinic = await this.getUserClinicAndRole(userId);
    const isSender = message.sender?.id === userId;
    const isClinicAdmin = userClinic.role === UserRole.CLINIC_ADMIN;

    if (!isSender && !isClinicAdmin) {
      throw new UnauthorizedException('You can only delete your own messages');
    }

    await this.messageRepository.delete({ id: messageId });
    return { success: true, message: 'Message deleted successfully' };
  }

  async deleteChatHistory(chatId: string, userId: string) {
    const hasAccess = await this.verifyChatAccess(chatId, userId);
    if (!hasAccess) {
      throw new UnauthorizedException('You do not have access to this chat');
    }

    // Delete all messages in the chat (clears history, keeps the conversation)
    await this.messageRepository.delete({ chat: { id: chatId } });
    await this.chatRepository.update({ id: chatId }, { updated_at: new Date() } as any);

    return { success: true, message: 'Chat history deleted successfully' };
  }

  async deleteChat(chatId: string, userId: string) {
    return await this.deleteChatHistory(chatId, userId);
  }

  // --- friend / pinned list ---  

  async getPinnedContacts(userID : string) { // get the friends list
    const user = await this.userRepository.findOne({ 
      where: { id: userID } 
    });

    if (!user) return null;

    if (!user.pinnedContacts || user.pinnedContacts.length === 0) {
      return [];
    }
    const pinnedContacts = await this.userRepository.find({
      where : {
        id: In(user.pinnedContacts)
      },
      relations: { doctor: true, reception: true, clinicAdmin: true },
    });

    const validPinned: User[] = [];
    for (const contact of pinnedContacts) {
      const canChat = await this.validateCanChat(userID, contact.id);
      if (canChat) {
        validPinned.push(contact);
      }
    }

    return validPinned.map(u => this.formatUser(u));
  }

  async pinContact(userID : string, targetUserID : string) { // add to friends list
    const canChat = await this.validateCanChat(userID, targetUserID);
    if (!canChat) {
      throw new UnauthorizedException('You can only pin users in your clinic (admin, doctor, reception).');
    }

    const user = await this.userRepository.findOne({ 
      where: { id: userID } 
    });
  
    if (!user) {
      return null;
    }

    if (!user.pinnedContacts) {
      user.pinnedContacts = [];
    }

    if (!user.pinnedContacts.includes(targetUserID))
    {
      user.pinnedContacts.push(targetUserID);
      await this.userRepository.save(user);
    }
    return { success: true, message: 'contact pinned successfully', pinnedContacts: user.pinnedContacts };  
  }

  async unpinContact(userID : string , targetUserID : string) {// remove from friends list
    const user = await this.userRepository.findOne({ 
      where: { id: userID } 
    });
  
    if (!user) {
      return null;
    }
    if (!user.pinnedContacts) {
      user.pinnedContacts = [];
    }
    user.pinnedContacts = user.pinnedContacts.filter((id) => id != targetUserID);

    await this.userRepository.save(user);

    return { success: true, message: 'contact unpinned successfully', pinnedContacts: user.pinnedContacts };  
  }

  // --- security / helper ---

  async verifyChatAccess(chatID: string, senderId: string): Promise<boolean> {
    const chat = await this.chatRepository.findOne({ 
       where: [
        { id: chatID, user_1: { id: senderId } }, 
        { id: chatID, user_2: { id: senderId } }
       ],
       relations: {
         user_1: true,
         user_2: true,
       }
    });
    if (!chat) return false;

    const otherUserId = chat.user_1.id === senderId ? chat.user_2.id : chat.user_1.id;
    return await this.validateCanChat(senderId, otherUserId);
  }

  async getLatestChats(userId: string) { // fetch the chats sorted by updated_at
    const userClinic = await this.getUserClinicAndRole(userId);
    if (!userClinic.clinicId) return [];

    // Ensure every eligible colleague in the clinic has an initialized chat (even if empty)
    const clinicColleagues = await this.getClinicContacts(userId);
    for (const colleague of clinicColleagues) {
      const existing = await this.chatRepository.findOne({
        where: [
          { user_1: { id: userId }, user_2: { id: colleague.id } },
          { user_1: { id: colleague.id }, user_2: { id: userId } },
        ],
      });

      if (!existing) {
        const newChat = this.chatRepository.create({
          user_1: { id: userId },
          user_2: { id: colleague.id },
        });
        await this.chatRepository.save(newChat);
      }
    }

    const chats = await this.chatRepository.find ({
      where : [
        {user_1 : {id : userId} },
        {user_2 : {id : userId} },
      ],
      relations: {
        user_1: { doctor: true, reception: true, clinicAdmin: true },
        user_2: { doctor: true, reception: true, clinicAdmin: true },
      },
      order : {
        updated_at : 'DESC'
      }
    });

    const validChats: Chat[] = [];
    for (const chat of chats) {
      const otherUserId = chat.user_1.id === userId ? chat.user_2.id : chat.user_1.id;
      const canChat = await this.validateCanChat(userId, otherUserId);
      if (canChat) {
        validChats.push(chat);
      }
    }

    const validChatIds = validChats.map(c => c.id);
    const lastMessagesMap = new Map<string, any>();

    if (validChatIds.length > 0) {
      const messages = await this.messageRepository
        .createQueryBuilder('message')
        .innerJoinAndSelect('message.chat', 'chat')
        .innerJoinAndSelect('message.sender', 'sender')
        .where('chat.id IN (:...validChatIds)', { validChatIds })
        .orderBy('message.created_at', 'DESC')
        .getMany();

      for (const msg of messages) {
        if (!lastMessagesMap.has(msg.chat.id)) {
          lastMessagesMap.set(msg.chat.id, {
            id: msg.id,
            message: msg.message,
            senderId: msg.sender?.id,
            created_at: msg.created_at,
          });
        }
      }
    }

    return validChats
      .map(chat => this.formatChat(chat, lastMessagesMap.get(chat.id)))
      .sort((a, b) => {
        const timeA = new Date(a.lastMessage?.created_at || a.updated_at).getTime();
        const timeB = new Date(b.lastMessage?.created_at || b.updated_at).getTime();
        return timeB - timeA;
      });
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
  
  // 2. clear the red badges when the chat is opened
  async markChatAsRead(chatID: string, userId: string) {
    await this.messageRepository
      .createQueryBuilder()
      .update(Message)
      .set({ isRead: true })
      .where('chat_id = :chatID', { chatID })
      .andWhere('user_id != :userId', { userId })
      .andWhere('is_read = false')
      .execute();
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

  // 4. Get all clinic colleagues the current user can chat with
  async getClinicContacts(userId: string): Promise<any[]> {
    const userClinic = await this.getUserClinicAndRole(userId);
    if (!userClinic.clinicId) return [];

    const clinicId = userClinic.clinicId;
    const currentUserRole = userClinic.role;

    const [doctors, receptions, clinic] = await Promise.all([
      this.doctorRepository.find({
        where: { clinic_id: clinicId },
        relations: { user: true },
      }),
      this.receptionRepository.find({
        where: { clinic_id: clinicId },
        relations: { user: true },
      }),
      this.clinicRepository.findOne({
        where: { id: clinicId },
        relations: { created_by: { user: true } },
      }),
    ]);

    const colleagues: any[] = [];

    // Doctors in same clinic
    for (const d of doctors) {
      if (d.user && d.user_id !== userId) {
        colleagues.push({
          id: d.user_id,
          email: d.user.email,
          role: 'doctor',
          firstName: d.first_name || '',
          lastName: d.last_name || '',
          avatar: d.photo_url || undefined,
        });
      }
    }

    // Reception in same clinic
    for (const r of receptions) {
      if (r.user && r.user_id !== userId) {
        colleagues.push({
          id: r.user_id,
          email: r.user.email,
          role: 'reception_employe',
          firstName: r.first_name || '',
          lastName: r.last_name || '',
          avatar: r.photo_url || undefined,
        });
      }
    }

    // Admin in same clinic (available to doctor and reception, but NOT to another admin)
    if (currentUserRole !== UserRole.CLINIC_ADMIN) {
      let admin: ClinicAdmin | null | undefined = clinic?.created_by;
      if (!admin?.user && clinic?.clinic_Admin_id) {
        admin = await this.clinicAdminRepository.findOne({
          where: { id: clinic.clinic_Admin_id },
          relations: { user: true },
        });
      }

      if (admin?.user && admin.user_id !== userId) {
        colleagues.push({
          id: admin.user_id,
          email: admin.user.email,
          role: 'clinic_admin',
          firstName: admin.first_name || '',
          lastName: admin.last_name || '',
          avatar: admin.photo_url || undefined,
        });
      }
    }

    // Filter to ensure strictly valid clinic & role pairs
    const validColleagues: any[] = [];
    for (const c of colleagues) {
      const canChat = await this.validateCanChat(userId, c.id);
      if (canChat) {
        validColleagues.push(c);
      }
    }

    return validColleagues;
  }

}
