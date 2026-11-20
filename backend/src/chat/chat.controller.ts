import { Controller, Get, Post, Body, Delete ,Param, Query, ParseUUIDPipe, UnauthorizedException , NotFoundException, Patch } from '@nestjs/common';
import { ChatService } from './chat.service.js';
import { CreateChatDto } from './dto/create-chat.dto.js';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  // POST http://localhost:3000/chat?userId=...
  @Post() // dto of CreateChatDto later
  async createChat(@Query('userId',ParseUUIDPipe) currentUserId: string , @Body() {targetUserId} : CreateChatDto) 
  {
    if (currentUserId === targetUserId) {
      throw new UnauthorizedException('you cannot create a chat with yourself');
    }
    return await this.chatService.creatChat(currentUserId , targetUserId)
  }

  @Get('latest')
  async getLatestChats(@Query('userId', ParseUUIDPipe) userId: string) {
    return await this.chatService.getLatestChats(userId);
  }

  @Get(':id/messages') // id is the id of the chat 
  async getMessages(@Param('id',ParseUUIDPipe) chatId: string 
  , @Query('userId',ParseUUIDPipe) userId : string  ) 
  {
    const hasAccess =  await this.chatService.verifyChatAccess(chatId, userId);
    if (!hasAccess)
      throw new UnauthorizedException('You do not have permission to view this chat history');
    return await this.chatService.getMessages(chatId);
  }

  @Post(':id/messages') // POST /chat/:id/messages?userId=...
  async sendMessage(
    @Param('id', ParseUUIDPipe) chatId: string,
    @Query('userId', ParseUUIDPipe) userId: string,
    @Body('message') message: string,
  ) {
    const hasAccess = await this.chatService.verifyChatAccess(chatId, userId);
    if (!hasAccess)
      throw new UnauthorizedException('You do not have permission to send messages in this chat');
    return await this.chatService.saveMessage(chatId, userId, message);
  }
// =========================================================
// ====================== friends =========================
// =========================================================

@Get('friends')
  async getPinnedContacts(@Query('userId', ParseUUIDPipe) userId: string) {
    const result = await this.chatService.getPinnedContacts(userId);
    
    if (!result) {
      throw new NotFoundException('User not found in the database');
    }    
    return result;
  }


  @Post('friends')
  
  async pinContact(
    @Query('userId', ParseUUIDPipe) currentUserId: string,
    @Body('targetUserId', ParseUUIDPipe) targetUserId: string
  )
  {
    if (currentUserId === targetUserId) {
      throw new UnauthorizedException('You cannot pin yourself');
    }
    const result = await this.chatService.pinContact(currentUserId, targetUserId);
    
    if (!result) {
      throw new NotFoundException('User not found in the database');
    }

    return result;
  } 


@Delete('friends/:targetId')
  async unpinContact(
    @Query('userId', ParseUUIDPipe) currentUserId: string,
    @Param('targetId', ParseUUIDPipe) targetUserId: string
  ) {
    const result = await this.chatService.unpinContact(currentUserId, targetUserId);
    
    if (!result) {
      throw new NotFoundException('User not found in the database.');
    }

    return result;
  }

@Get('unread')
async getUnreadCounts(@Query('userId', ParseUUIDPipe) userId: string){
  return await this.chatService.getUnreadMessagesCount(userId);
}


@Patch(':id/read')
    async markChatAsRead(
      @Param('id', ParseUUIDPipe) chatId: string,
      @Query('userId', ParseUUIDPipe) userId: string
    ) {
      const hasAccess = await this.chatService.verifyChatAccess(chatId, userId);
      if (!hasAccess)
        throw new UnauthorizedException('You do not have permission to access this chat');
      return await this.chatService.markChatAsRead(chatId, userId);
    }




}
