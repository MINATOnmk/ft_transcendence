import { io, type Socket } from "socket.io-client";

let socket: Socket | null = null;
let connectionCount = 0;
let disconnectTimer: ReturnType<typeof setTimeout> | null = null;

// online users, saved here so we don't miss the first "onlineUsers" event
let onlineUsers: ReadonlySet<string> = new Set();
const listeners = new Set<() => void>();

function updateOnlineUsers(users: Set<string>) {
  onlineUsers = users;
  listeners.forEach((listener) => listener());
}

function createSocket(): Socket {
  // the backend gets the user from the accessToken cookie
  const newSocket = io("/chat", {
    path: "/socket.io",
    withCredentials: true,
    transports: ["websocket", "polling"],
  });

  newSocket.on("onlineUsers", ({ userIds }: { userIds: string[] }) => {
    updateOnlineUsers(new Set(userIds));
  });

  newSocket.on("greenDotUpdate", ({ userId, status }: { userId: string; status: string }) => {
    const users = new Set(onlineUsers);
    if (status === "online") users.add(userId);
    else users.delete(userId);
    updateOnlineUsers(users);
  });

  newSocket.on("disconnect", () => updateOnlineUsers(new Set()));

  return newSocket;
}

export const chatSocketService = {
  connect(): Socket {
    if (disconnectTimer) {
      clearTimeout(disconnectTimer);
      disconnectTimer = null;
    }
    if (!socket) {
      socket = createSocket();
    }
    connectionCount += 1;
    return socket;
  },

  disconnect(): void {
    connectionCount = Math.max(0, connectionCount - 1);
    if (connectionCount > 0 || !socket || disconnectTimer) return;

    // wait a little before closing, react strict mode mount the component two times
    // and closing directly give "WebSocket is closed before the connection is established"
    disconnectTimer = setTimeout(() => {
      disconnectTimer = null;
      if (connectionCount === 0 && socket) {
        socket.disconnect();
        socket = null;
        updateOnlineUsers(new Set());
      }
    }, 1000);
  },

  getSocket(): Socket | null {
    return socket;
  },

  subscribeOnlineUsers(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  getOnlineUsers(): ReadonlySet<string> {
    return onlineUsers;
  },
};
