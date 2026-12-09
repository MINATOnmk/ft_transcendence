 export interface ChatParticipant {
      id: string;
      email: string;
      role?: string;
      avatar?: string;
      firstName?: string;
      lastName?: string;
    }
    
export interface LastMessagePreview {
  id: string;
  message: string;
  senderId: string;
  created_at: string;
}

export interface ChatItem {
  id: string;
  user_1: ChatParticipant;
  user_2: ChatParticipant;
  lastMessage?: LastMessagePreview | null;
  created_at: string;
  updated_at: string;
}
    
    export interface ChatMessage {
      id: string;
      message: string;
      isRead: boolean;
      sender: ChatParticipant;
      created_at: string;
      updated_at?: string;
      chat?: { id: string };
    }
    
    export interface UnreadCountResponse {
      chatId: string;
      count: string;
    }
    
    export function getOtherUser(chat: ChatItem, currentUserId: string): ChatParticipant {
      return chat.user_1.id === currentUserId ? chat.user_2 : chat.user_1;
    }