import { ConnectedSocket, MessageBody, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service.js';
// import { ChatService } from './chat.service.ts';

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
      this.server.emit('greenDotUpdate', {userId , status: 'offonline'})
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
  }

  // is typing 
  @SubscribeMessage('isTyping')
  handletyping(@ConnectedSocket() client: Socket, @MessageBody() payload: any) // dto lateer
  {
    client.to(payload.chatID).emit('userTyping', 
      {
        userId : client.handshake.auth.query,
        isTyping : payload.isTyping
      }
    );

  }


}
