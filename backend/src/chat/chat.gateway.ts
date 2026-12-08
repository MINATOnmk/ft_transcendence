import { ConnectedSocket, MessageBody, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { UseFilters } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { ChatService } from './chat.service.js';
import { JoinRoomDto, SendMessageDto } from './dto/gateway.dto.js';
import { SkipThrottle } from '@nestjs/throttler';
import { WsValidationFilter } from './ws-validation.filter.js';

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

@SkipThrottle()
@WebSocketGateway({ namespace: 'chat' })
@UseFilters(new WsValidationFilter())
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly chatService: ChatService,
    private readonly jwtService: JwtService,
  ) {}

  private onlineUsers = new Map<string, Set<string>>();
  private usersClinic = new Map<string, string | null>();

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

    client.emit('onlineUsers', { userIds: this.getOnlineUsers(clinicId) });
  }

  handleDisconnect(client: Socket) {
    const userId = client.data.userId;
    if (!userId) return;

    const sockets = this.onlineUsers.get(userId);
    if (!sockets) return;
    sockets.delete(client.id);

    if (sockets.size > 0) return;

    this.onlineUsers.delete(userId);
    const clinicId = this.usersClinic.get(userId);
    this.usersClinic.delete(userId);

    if (clinicId) {
      this.server.to(`clinic:${clinicId}`).emit('greenDotUpdate', { userId, status: 'offline' });
    }
  }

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

  private checkUser(client: Socket): string | null {
    return client.data.userId ?? null;
  }

  @SubscribeMessage('joinRoom')
  async handleJoin(@ConnectedSocket() client: Socket, @MessageBody() { chatID }: JoinRoomDto) {
    const userId = this.checkUser(client);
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
    const senderId = this.checkUser(client);
    if (!senderId) return;

    const hasAccess = await this.chatService.verifyChatAccess(chatID, senderId);
    if (!hasAccess) return;

    const savedMsg = await this.chatService.saveMessage(chatID, senderId, text);
    this.server.to(chatID).emit('receiveNewMessage', savedMsg);

    const receiverId = await this.chatService.getChatReceiverId(chatID, senderId);
    if (receiverId) {
      this.server.to(`user:${receiverId}`).emit('newNotification', { chatId: chatID });
    }
  }

  @SubscribeMessage('markAsRead')
  async handleMarkAsread(@ConnectedSocket() client: Socket, @MessageBody() { chatID }: JoinRoomDto) {
    const userId = this.checkUser(client);
    if (!userId) return;

    const hasAccess = await this.chatService.verifyChatAccess(chatID, userId);
    if (!hasAccess) return;

    await this.chatService.markChatAsRead(chatID, userId);
    this.server.to(`user:${userId}`).emit('chatMarkedAsRead', { chatId: chatID });
  }
}
