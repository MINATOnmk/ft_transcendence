import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  OnGatewayInit,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { QueueService } from "./queue.service.js";

@WebSocketGateway()
export class QueueGateway
  implements OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit
{
  @WebSocketServer()
  server: Server;

  constructor(private readonly queueService: QueueService) {}

  afterInit(server: Server) {
    this.queueService.setServer(server);
  }

  @SubscribeMessage("queue:join")
  async join(
    @ConnectedSocket() client: Socket,
    @MessageBody()
    data: {
      doctorId: string;
      patientId: string;
      bookingId: string;
      date: string;
    },
  ) {
    const room = `doctor:${data.doctorId}:${data.date}`;
    await client.join(room);

    const queue = await this.queueService.getDoctorQueue(
      data.doctorId,
      data.date,
    );

    this.server.to(room).emit("queue:updated", queue);

    return queue;
  }

  handleConnection(client: Socket) {
    client.emit("queue:connected", { clientId: client.id });
  }

  handleDisconnect(client: Socket) {
    client.removeAllListeners();
  }
}
