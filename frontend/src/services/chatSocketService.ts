import { io, type Socket } from "socket.io-client";

let socket: Socket | null = null;
let connectionCount = 0;

export const chatSocketService = {
  connect(userId: string): Socket {
    if (!socket) {
      socket = io("/chat", {
        path: "/socket.io",
        query: { userId },
        transports: ["websocket", "polling"],
      });
    }

    connectionCount += 1;
    return socket;
  },

  disconnect(): void {
    connectionCount = Math.max(0, connectionCount - 1);

    if (connectionCount === 0 && socket) {
      socket.disconnect();
      socket = null;
    }
  },

  getSocket(): Socket | null {
    return socket;
  },
};
