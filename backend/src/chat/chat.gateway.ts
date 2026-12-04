import { ConnectedSocket, MessageBody, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service.js';
import { JoinRoomDto, SendMessageDto, TypingDto } from './dto/gateway.dto.js';

// this for the server websocket bind the socket.io server to the node procces
@WebSocketGateway({ namespace: 'chat', cors: { origin: 'http://localhost:5173' } }) // separated form the boking
// socket :Server;

export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect
 {

  @WebSocketServer()
  server: Server;

  constructor(private readonly chatService: ChatService) {} // inject the chatservice 
  
  
  // user id and the socket temp id

  private activeUsers = new Map<string, string>();
  
  
  // implement the class of connection and deconections
  handleConnection(client: Socket) {
    const userId = client.handshake.query.userId as string;

    if (userId)
    {
      this.activeUsers.set(userId,client.id);
      this.server.emit('greenDotUpdate', {userId , status: 'online'})
    }
  }

  handleDisconnect(client: Socket) {
  const userId = client.handshake.query.userId as string;

    if (userId)
    {
      this.activeUsers.delete(userId);
      this.server.emit('greenDotUpdate', {userId , status: 'offline'})
    }
  }
  
  // logic of join the rom and leaving the rom
  @SubscribeMessage('joinRoom')
  async handleJoin(@ConnectedSocket() client: Socket, @MessageBody() {chatID}: JoinRoomDto)
  {
    const clientId = client.handshake.query.userId as string;
    const hasAccess = await this.chatService.verifyChatAccess(chatID,clientId);
    
    if (!hasAccess) return;
    
    client.join(chatID);
  }

  @SubscribeMessage('leaveRoom')
  handleLeave(@ConnectedSocket() client: Socket, @MessageBody() {chatID}: JoinRoomDto) 
  {
    client.leave(chatID);
  }
  
  // the core messaging 
  // update this later 

  @SubscribeMessage('sendMessage')
  async handleSend(@ConnectedSocket() client: Socket, @MessageBody() {chatID, text}: SendMessageDto) { 
    const senderId = client.handshake.query.userId as string;

    const hasAccess = await this.chatService.verifyChatAccess(chatID,senderId);
    
    if (!hasAccess) return;

    const savedMsg = await this.chatService.saveMessage(
      chatID,
      senderId,
      text
    );
    this.server.to(chatID).emit('receiveNewMessage', savedMsg);
  
  // live notification logic
  
    const receiverId = await this.chatService.getChatReceiverId(chatID, senderId);
    
    if (receiverId) 
    {
      const receiverSocketId = this.activeUsers.get(receiverId);
      if (receiverSocketId) { // the senderid is online 
        this.server.to(receiverSocketId).emit('newNotification', { chatId: chatID });
      }
    }

  }

  @SubscribeMessage('markAsRead')
  
  async handleMarkAsread(
        @ConnectedSocket() client: Socket,
        @MessageBody(){ chatID }: JoinRoomDto
  )
  {
    const userId = client.handshake.query.userId as string;
    const hasAccess = await this.chatService.verifyChatAccess(chatID, userId);
    
    if (hasAccess) {
      await this.chatService.markChatAsRead(chatID, userId);
      client.emit('chatMarkedAsRead', { chatId: chatID });
    }
  }

  // is typing 
  @SubscribeMessage('isTyping')
  async handletyping(@ConnectedSocket() client: Socket, @MessageBody() {chatID , isTyping}: TypingDto) // dto lateer
  {
    const senderId = client.handshake.query.userId as string;

    const hasAccess = await this.chatService.verifyChatAccess(chatID, senderId);
    if (!hasAccess) return;
    
    client.to(chatID).emit('userTyping', 
      {
        userId : senderId,
        isTyping : isTyping
      }
    );
  }
}
