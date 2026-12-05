import { ConnectedSocket, MessageBody, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { UseFilters } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { ChatService } from './chat.service.js';
import { JoinRoomDto, SendMessageDto, TypingDto } from './dto/gateway.dto.js';
import { WsRateLimiter } from './ws-rate-limiter.js';
import { WsValidationFilter } from './ws-validation.filter.js';

// get a cookie value from the cookie header
export function readCookie(header: string | undefined, name: string): string | null {
  if (!header) return null;
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) {
      try {
        return decodeURIComponent(rest.join('='));
      } catch {
        return null;
      }
    }
  }
  return null;
}

@WebSocketGateway({ namespace: 'chat' })
@UseFilters(new WsValidationFilter())
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly chatService: ChatService,
    private readonly jwtService: JwtService,
  ) {}

  // userId -> all the sockets of this user (one per tab)
  private onlineUsers = new Map<string, Set<string>>();
  // userId -> clinicId
  private usersClinic = new Map<string, string | null>();
  private rateLimiter = new WsRateLimiter();

  async handleConnection(client: Socket) {
    const userId = this.getUserFromToken(client);
    if (!userId) {
      client.disconnect(true);
      return;
    }
    client.data.userId = userId;
    client.join(`user:${userId}`);

    let clinicId: string | null = null;
    try {
      const result = await this.chatService.getUserClinicAndRole(userId);
      clinicId = result.clinicId;
    } catch {
      clinicId = null;
    }

    // the client can leave before we get the clinic
    if (!client.connected) return;

    this.usersClinic.set(userId, clinicId);
    if (!this.onlineUsers.has(userId)) {
      this.onlineUsers.set(userId, new Set());
    }
    const sockets = this.onlineUsers.get(userId)!;
    const wasOffline = sockets.size === 0;
    sockets.add(client.id);

    if (clinicId) {
      client.join(`clinic:${clinicId}`);
      if (wasOffline) {
        client.to(`clinic:${clinicId}`).emit('greenDotUpdate', { userId, status: 'online' });
      }
    }

    // send the list of users already online
    client.emit('onlineUsers', { userIds: this.getOnlineUsers(clinicId) });
  }

  handleDisconnect(client: Socket) {
    const userId = client.data.userId;
    if (!userId) return;

    const sockets = this.onlineUsers.get(userId);
    if (!sockets) return;
    sockets.delete(client.id);

    // user still have another tab open
    if (sockets.size > 0) return;

    this.onlineUsers.delete(userId);
    const clinicId = this.usersClinic.get(userId);
    this.usersClinic.delete(userId);
    this.rateLimiter.forget(userId);

    if (clinicId) {
      this.server.to(`clinic:${clinicId}`).emit('greenDotUpdate', { userId, status: 'offline' });
    }
  }

  // same check as jwt.strategy.ts
  private getUserFromToken(client: Socket): string | null {
    const token = readCookie(client.handshake.headers.cookie, 'accessToken');
    if (!token) return null;
    try {
      const payload = this.jwtService.verify(token);
      if (payload.purpose || !payload.role || !payload.sub) return null;
      return String(payload.sub);
    } catch {
      return null;
    }
  }

  private getOnlineUsers(clinicId: string | null): string[] {
    if (!clinicId) return [];
    const users: string[] = [];
    for (const [userId, clinic] of this.usersClinic) {
      if (clinic === clinicId && this.onlineUsers.get(userId)?.size) {
        users.push(userId);
      }
    }
    return users;
  }

  // return the userId if the user is logged and not spamming
  private checkUser(client: Socket, event: string): string | null {
    const userId = client.data.userId;
    if (!userId) return null;
    if (!this.rateLimiter.consume(userId, event)) {
      client.emit('rateLimited', { event });
      return null;
    }
    return userId;
  }

  @SubscribeMessage('joinRoom')
  async handleJoin(@ConnectedSocket() client: Socket, @MessageBody() { chatID }: JoinRoomDto) {
    const userId = this.checkUser(client, 'joinRoom');
    if (!userId) return;

    const hasAccess = await this.chatService.verifyChatAccess(chatID, userId);
    if (!hasAccess) return;

    client.join(chatID);
  }

  @SubscribeMessage('leaveRoom')
  handleLeave(@ConnectedSocket() client: Socket, @MessageBody() { chatID }: JoinRoomDto) {
    client.leave(chatID);
  }

  @SubscribeMessage('sendMessage')
  async handleSend(@ConnectedSocket() client: Socket, @MessageBody() { chatID, text }: SendMessageDto) {
    const senderId = this.checkUser(client, 'sendMessage');
    if (!senderId) return;

    const hasAccess = await this.chatService.verifyChatAccess(chatID, senderId);
    if (!hasAccess) return;

    const savedMsg = await this.chatService.saveMessage(chatID, senderId, text);
    this.server.to(chatID).emit('receiveNewMessage', savedMsg);

    // notify the receiver in all his tabs
    const receiverId = await this.chatService.getChatReceiverId(chatID, senderId);
    if (receiverId) {
      this.server.to(`user:${receiverId}`).emit('newNotification', { chatId: chatID });
    }
  }

  @SubscribeMessage('markAsRead')
  async handleMarkAsread(@ConnectedSocket() client: Socket, @MessageBody() { chatID }: JoinRoomDto) {
    const userId = this.checkUser(client, 'markAsRead');
    if (!userId) return;

    const hasAccess = await this.chatService.verifyChatAccess(chatID, userId);
    if (!hasAccess) return;

    await this.chatService.markChatAsRead(chatID, userId);
    this.server.to(`user:${userId}`).emit('chatMarkedAsRead', { chatId: chatID });
  }

  @SubscribeMessage('isTyping')
  async handletyping(@ConnectedSocket() client: Socket, @MessageBody() { chatID, isTyping }: TypingDto) {
    const senderId = this.checkUser(client, 'isTyping');
    if (!senderId) return;

    const hasAccess = await this.chatService.verifyChatAccess(chatID, senderId);
    if (!hasAccess) return;

    client.to(chatID).emit('userTyping', { userId: senderId, isTyping });
  }
}
