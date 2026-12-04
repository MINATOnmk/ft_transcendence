import { useEffect, useSyncExternalStore } from "react";
import type { ChatMessage } from "@/types/chat";
import { chatSocketService } from "@/services/chatSocketService";

interface ChatSocketCallbacks {
  onMessage?: (message: ChatMessage) => void;
  onNotification?: (payload: { chatId: string }) => void;
  onChatMarkedAsRead?: (payload: { chatId: string }) => void;
  onTyping?: (payload: { userId: string; isTyping: boolean }) => void;
}

export function useChatSocket(
  userId: string,
  selectedChatId: string | null,
  callbacks: ChatSocketCallbacks,
) {
  // connect only one time per user (not every time we change the chat)
  useEffect(() => {
    if (!userId) return;
    chatSocketService.connect();
    return () => chatSocketService.disconnect();
  }, [userId]);

  useEffect(() => {
    if (!userId) return;
    const socket = chatSocketService.getSocket();
    if (!socket) return;

    const handleMessage = (message: ChatMessage) => {
      callbacks.onMessage?.(message);

      if (message.chat?.id === selectedChatId && message.sender.id !== userId) {
        socket.emit("markAsRead", { chatID: selectedChatId });
      }
    };

    if (callbacks.onMessage) socket.on("receiveNewMessage", handleMessage);
    if (callbacks.onNotification) socket.on("newNotification", callbacks.onNotification);
    if (callbacks.onChatMarkedAsRead) socket.on("chatMarkedAsRead", callbacks.onChatMarkedAsRead);
    if (callbacks.onTyping) socket.on("userTyping", callbacks.onTyping);

    return () => {
      if (callbacks.onMessage) socket.off("receiveNewMessage", handleMessage);
      if (callbacks.onNotification) socket.off("newNotification", callbacks.onNotification);
      if (callbacks.onChatMarkedAsRead) socket.off("chatMarkedAsRead", callbacks.onChatMarkedAsRead);
      if (callbacks.onTyping) socket.off("userTyping", callbacks.onTyping);
    };
  }, [
    userId,
    selectedChatId,
    callbacks.onMessage,
    callbacks.onNotification,
    callbacks.onChatMarkedAsRead,
    callbacks.onTyping,
  ]);

  // join the room of the selected chat (and join again after a reconnect)
  useEffect(() => {
    if (!userId || !selectedChatId) return;
    const socket = chatSocketService.getSocket();
    if (!socket) return;

    const joinRoom = () => socket.emit("joinRoom", { chatID: selectedChatId });
    if (socket.connected) joinRoom();
    socket.on("connect", joinRoom);

    return () => {
      socket.off("connect", joinRoom);
      if (socket.connected) socket.emit("leaveRoom", { chatID: selectedChatId });
    };
  }, [userId, selectedChatId]);

  const onlineUserIds = useSyncExternalStore(
    chatSocketService.subscribeOnlineUsers,
    chatSocketService.getOnlineUsers,
  );

  const sendMessage = (chatId: string, text: string) => {
    chatSocketService.getSocket()?.emit("sendMessage", {
      chatID: chatId,
      text,
    });
  };

  const markAsRead = (chatId: string) => {
    chatSocketService.getSocket()?.emit("markAsRead", {
      chatID: chatId,
    });
  };

  const setTyping = (chatId: string, isTyping: boolean) => {
    chatSocketService.getSocket()?.emit("isTyping", {
      chatID: chatId,
      isTyping,
    });
  };

  return { sendMessage, markAsRead, setTyping, onlineUserIds };
}
