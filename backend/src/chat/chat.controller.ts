import { Controller, Get, Post, Body, Delete, Param, Req, UseGuards, ParseUUIDPipe, UnauthorizedException, NotFoundException, Patch } from '@nestjs/common';
import { ChatService } from './chat.service.js';
import { CreateChatDto } from './dto/create-chat.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@Controller('chat')
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  // POST /chat
  @Post() // dto of CreateChatDto later
  async createChat(@Req() req: any, @Body() {targetUserId} : CreateChatDto) 
  {
    const currentUserId: string = req.user.userId;
    if (currentUserId === targetUserId) {
      throw new UnauthorizedException('you cannot create a chat with yourself');
    }
    return await this.chatService.creatChat(currentUserId , targetUserId)
  }

  @Get('latest')
  async getLatestChats(@Req() req: any) {
    const userId: string = req.user.userId;
    return await this.chatService.getLatestChats(userId);
  }

  @Get(':id/messages') // id is the id of the chat 
  async getMessages(@Param('id',ParseUUIDPipe) chatId: string 
  , @Req() req: any) 
  {
    const userId: string = req.user.userId;
    const hasAccess =  await this.chatService.verifyChatAccess(chatId, userId);
    if (!hasAccess)
      throw new UnauthorizedException('You do not have permission to view this chat history');
    return await this.chatService.getMessages(chatId);
  }

  @Post(':id/messages') // POST /chat/:id/messages
  async sendMessage(
    @Param('id', ParseUUIDPipe) chatId: string,
    @Req() req: any,
    @Body('message') message: string,
  ) {
    const userId: string = req.user.userId;
    const hasAccess = await this.chatService.verifyChatAccess(chatId, userId);
    if (!hasAccess)
      throw new UnauthorizedException('You do not have permission to send messages in this chat');
    return await this.chatService.saveMessage(chatId, userId, message);
  }

  @Delete(':chatId/messages/:messageId')
  async deleteMessage(
    @Param('chatId', ParseUUIDPipe) chatId: string,
    @Param('messageId', ParseUUIDPipe) messageId: string,
    @Req() req: any,
  ) {
    const userId: string = req.user.userId;
    return await this.chatService.deleteMessage(chatId, messageId, userId);
  }

  // later 
  @Delete(':id/history')
  async deleteChatHistory(
    @Param('id', ParseUUIDPipe) chatId: string,
    @Req() req: any,
  ) {
    const userId: string = req.user.userId;
    return await this.chatService.deleteChatHistory(chatId, userId);
  }
  // later 
  @Delete(':id')
  async deleteChat(
    @Param('id', ParseUUIDPipe) chatId: string,
    @Req() req: any,
  ) {
    const userId: string = req.user.userId;
    return await this.chatService.deleteChatHistory(chatId, userId);
  }
// =========================================================
// ====================== friends =========================
// =========================================================

@Get('friends')
  async getPinnedContacts(@Req() req: any) {
    const userId: string = req.user.userId;
    const result = await this.chatService.getPinnedContacts(userId);
    
    if (!result) {
      throw new NotFoundException('User not found in the database');
    }    
    return result;
  }


  @Post('friends')
  
  async pinContact(
    @Req() req: any,
    @Body('targetUserId', ParseUUIDPipe) targetUserId: string
  )
  {
    const currentUserId: string = req.user.userId;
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
    @Req() req: any,
    @Param('targetId', ParseUUIDPipe) targetUserId: string
  ) {
    const currentUserId: string = req.user.userId;
    const result = await this.chatService.unpinContact(currentUserId, targetUserId);
    
    if (!result) {
      throw new NotFoundException('User not found in the database.');
    }

    return result;
  }

  // new
@Get('clinic-contacts')
  async getClinicContacts(@Req() req: any) {
    const userId: string = req.user.userId;
    return await this.chatService.getClinicContacts(userId);
  }


@Get('unread')
async getUnreadCounts(@Req() req: any){
  const userId: string = req.user.userId;
  return await this.chatService.getUnreadMessagesCount(userId);
}

// new
@Patch(':id/read')
    async markChatAsRead(
      @Param('id', ParseUUIDPipe) chatId: string,
      @Req() req: any
    ) {
      const userId: string = req.user.userId;
      const hasAccess = await this.chatService.verifyChatAccess(chatId, userId);
      if (!hasAccess)
        throw new UnauthorizedException('You do not have permission to access this chat');
      return await this.chatService.markChatAsRead(chatId, userId);
    }

}
