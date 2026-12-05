import api from "@/APIs/api";
import type { ChatItem, ChatMessage, UnreadCountResponse, ChatParticipant } from "@/types/chat";

// no userId here, the backend takes the user from the cookie
export const chatService = {
  // GET /chat/latest
  getLatestChats: async (): Promise<ChatItem[]> => {
    const response = await api.get<ChatItem[]>(`/chat/latest`);
    return response.data;
  },

  // GET /chat/:id/messages
  getMessages: async (chatId: string): Promise<ChatMessage[]> => {
    const response = await api.get<ChatMessage[]>(`/chat/${chatId}/messages`);
    return response.data;
  },

  // GET /chat/unread
  getUnreadCounts: async (): Promise<Record<string, number>> => {
    const response = await api.get<UnreadCountResponse[]>(`/chat/unread`);
    const map: Record<string, number> = {};
    response.data.forEach((item) => {
      map[item.chatId] = parseInt(item.count, 10);
    });
    return map;
  },

  // GET /chat/friends
  getPinnedContacts: async (): Promise<ChatParticipant[]> => {
    const response = await api.get<ChatParticipant[]>(`/chat/friends`);
    return response.data;
  },

  // POST /chat/friends { targetUserId }
  pinContact: async (targetUserId: string): Promise<void> => {
    await api.post(`/chat/friends`, { targetUserId });
  },

  // DELETE /chat/friends/:targetId
  unpinContact: async (targetUserId: string): Promise<void> => {
    await api.delete(`/chat/friends/${targetUserId}`);
  },

  // DELETE /chat/:chatId/messages/:messageId
  deleteMessage: async (chatId: string, messageId: string): Promise<void> => {
    await api.delete(`/chat/${chatId}/messages/${messageId}`);
  },
};
