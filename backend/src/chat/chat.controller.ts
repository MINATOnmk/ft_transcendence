import { Controller, Get, Post, Body, Delete, Param, Req, UseGuards, ParseUUIDPipe, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { ChatService } from './chat.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@Controller('chat')
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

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

@Get('unread')
async getUnreadCounts(@Req() req: any){
  const userId: string = req.user.userId;
  return await this.chatService.getUnreadMessagesCount(userId);
}

}
