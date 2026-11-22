 import api from "@/APIs/api";
    import type { ChatItem, ChatMessage, UnreadCountResponse, ChatParticipant } from "@/types/chat";    
    export const chatService = {
      // GET /chat/latest?userId=...
      getLatestChats: async (userId: string): Promise<ChatItem[]> => {
        const response = await api.get<ChatItem[]>(`/chat/latest`, {
          params: { userId },
        });
        return response.data;
      },
    
      // GET /chat/:id/messages?userId=...
      getMessages: async (chatId: string, userId: string): Promise<ChatMessage[]> => {
        const response = await api.get<ChatMessage[]>(`/chat/${chatId}/messages`, {
          params: { userId },
        });
        return response.data;
      },
    
      // GET /chat/unread?userId=...
      getUnreadCounts: async (userId: string): Promise<Record<string, number>> => {
        const response = await api.get<UnreadCountResponse[]>(`/chat/unread`, {
          params: { userId },
        });
        const map: Record<string, number> = {};
        response.data.forEach((item) => {
          map[item.chatId] = parseInt(item.count, 10);
        });
        return map;
      },
    
      // POST /chat?userId=... { targetUserId }
      createChat: async (userId: string, targetUserId: string): Promise<ChatItem> => {
        const response = await api.post<ChatItem>(
          `/chat`,
          { targetUserId },
          { params: { userId } }
        );
        return response.data;
      },
    
      // GET /chat/friends?userId=...
      getPinnedContacts: async (userId: string): Promise<ChatParticipant[]> => {
        const response = await api.get<ChatParticipant[]>(`/chat/friends`, {
          params: { userId },
        });
        return response.data;
      },

      // POST /chat/friends?userId=...
      pinContact: async (userId: string, targetUserId: string): Promise<void> => {
        await api.post(`/chat/friends`, { targetUserId }, { params: { userId } });
      },

      // DELETE /chat/friends/:targetId?userId=...
      unpinContact: async (userId: string, targetUserId: string): Promise<void> => {
        await api.delete(`/chat/friends/${targetUserId}`, { params: { userId } });
      },

      // GET /chat/clinic-contacts?userId=...
      // Returns clinic colleagues the current user hasn't chatted with yet
      getClinicContacts: async (userId: string): Promise<ChatParticipant[]> => {
        const response = await api.get<ChatParticipant[]>(`/chat/clinic-contacts`, {
          params: { userId },
        });
        return response.data;
      },
      
      // POST /chat/:id/messages?userId=...
      sendMessage: async (chatId: string, userId: string, message: string): Promise<ChatMessage> => {
        const response = await api.post<ChatMessage>(
          `/chat/${chatId}/messages`,
          { message },
          { params: { userId } }
        );
        return response.data;
      },
      
      // PATCH /chat/:id/read?userId=...
      markChatAsRead: async (chatId: string, userId: string): Promise<void> => {
        await api.patch(`/chat/${chatId}/read`, {}, { params: { userId } });
      },

      // DELETE /chat/:id/history?userId=...
      deleteChatHistory: async (chatId: string, userId: string): Promise<void> => {
        await api.delete(`/chat/${chatId}/history`, { params: { userId } });
      },

      // DELETE /chat/:id?userId=...
      deleteChat: async (chatId: string, userId: string): Promise<void> => {
        await api.delete(`/chat/${chatId}/history`, { params: { userId } });
      },

      // DELETE /chat/:chatId/messages/:messageId?userId=...
      deleteMessage: async (chatId: string, messageId: string, userId: string): Promise<void> => {
        await api.delete(`/chat/${chatId}/messages/${messageId}`, { params: { userId } });
      },
    };
