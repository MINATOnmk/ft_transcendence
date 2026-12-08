import api from "@/APIs/api";
import type { ChatItem, ChatMessage, UnreadCountResponse, ChatParticipant } from "@/types/chat";

export const chatService = {
  getLatestChats: async (): Promise<ChatItem[]> => {
    const response = await api.get<ChatItem[]>(`/chat/latest`);
    return response.data;
  },

  getMessages: async (chatId: string): Promise<ChatMessage[]> => {
    const response = await api.get<ChatMessage[]>(`/chat/${chatId}/messages`);
    return response.data;
  },

  getUnreadCounts: async (): Promise<Record<string, number>> => {
    const response = await api.get<UnreadCountResponse[]>(`/chat/unread`);
    const map: Record<string, number> = {};
    response.data.forEach((item) => {
      map[item.chatId] = parseInt(item.count, 10);
    });
    return map;
  },

  getPinnedContacts: async (): Promise<ChatParticipant[]> => {
    const response = await api.get<ChatParticipant[]>(`/chat/friends`);
    return response.data;
  },

  pinContact: async (targetUserId: string): Promise<void> => {
    await api.post(`/chat/friends`, { targetUserId });
  },

  unpinContact: async (targetUserId: string): Promise<void> => {
    await api.delete(`/chat/friends/${targetUserId}`);
  },
};
