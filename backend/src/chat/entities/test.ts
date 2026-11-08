import { 
  ConnectedSocket, 
  MessageBody, 
  OnGatewayConnection, 
  OnGatewayDisconnect, 
  SubscribeMessage, 
  WebSocketGateway, 
  WebSocketServer 
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service.js';

// this for the server websocket bind the socket.io server to the node procces
@WebSocketGateway({ namespace: 'chat', cors: { origin: 'http://localhost:5173' } }) // separated form the boking
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {

  @WebSocketServer()
  server: Server;

  // Track online users in RAM (Database UserID -> Socket ID)
  private activeUsers = new Map<string, string>(); 

  constructor(private readonly chatService: ChatService) {} // inject the chatservice 
  
  // implement the class of connection and deconections
  handleConnection(client: Socket) {
    const userId = client.handshake.query.userId as string; 
    
    if (userId) {
      this.activeUsers.set(userId, client.id);
      this.server.emit('userStatusChanged', { userId, status: 'online' });
    }
  }

  handleDisconnect(client: Socket) {
    const userId = client.handshake.query.userId as string;
    
    if (userId) {
      this.activeUsers.delete(userId);
      this.server.emit('userStatusChanged', { userId, status: 'offline' });
    }
  }
  
  // logic of join the rom and leaving the rom
  @SubscribeMessage('joinRoom')
  handleJoin(@ConnectedSocket() client: Socket, @MessageBody() chatID: string) {
    client.join(chatID);
  }

  @SubscribeMessage('leaveRoom')
  handleLeave(@ConnectedSocket() client: Socket, @MessageBody() chatID: string) {
    client.leave(chatID);
  }
  
  // the core messaging 
  @SubscribeMessage('sendMessage')
  async handleSend(@ConnectedSocket() client: Socket, @MessageBody() payload: any) { // dto lateer
    // Step A: Save permanently to PostgreSQL 
    const savedMsg = await this.chatService.saveMessage(
      payload.chatID,
      payload.senderId,
      payload.text
    );

    // Step B: Blast the message out ONLY to the people actively inside this specific room
    this.server.to(payload.chatID).emit('receiveNewMessage', savedMsg);
  }

  // is typing 
  @SubscribeMessage('isTyping')
  handletyping(@ConnectedSocket() client: Socket, @MessageBody() payload: any) { // dto lateer
    // Sends the typing indicator to everyone in the room EXCEPT the person typing
    client.to(payload.chatID).emit('userTyping', { 
      userId: client.handshake.query.userId, 
      isTyping: payload.isTyping 
    });
  }

}