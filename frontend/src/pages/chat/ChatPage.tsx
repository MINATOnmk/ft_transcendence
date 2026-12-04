import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/context/useAuth";
import { chatService } from "@/services/chatService";
import { getOtherUser, type ChatItem, type ChatMessage } from "@/types/chat";
import ChatSidebar from "@/components/custom-ui/ChatSidebar";
import ChatWindow from "@/components/custom-ui/ChatWindow";
import { useChatNotification } from "@/context/ChatNotificationContext";
import { useChatSocket } from "@/hooks/useChatSocket";

export default function ChatPage() {
  // get current user ID from auth context
  const { user } = useAuth();
  // get refreshUnread function from chat notification context to get the latest unread counts after marking messages as read
  const { refreshUnread } = useChatNotification(); // throw error  
  // get current user ID from auth context or fallback to userId if id is not available
  const currentUserId = user?.id ?? user?.userId ?? "";

  // State for chats,
  //  selected chat, 
  //  messages,
  //  unread counts,
  //  pinned contacts,
  //  loading states (chats and messages)
  const [chats, setChats] = useState<ChatItem[]>([]);
  const [selectedChat, setSelectedChat] = useState<ChatItem | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  // stores how many unread messages each conversation has, for the sidebar badges
  const [unreadCounts, setUnreadCounts] = useState<Record<string, number>>({});
  const [pinnedContactIds, setPinnedContactIds] = useState<string[]>([]);
  const [isLoadingChats, setIsLoadingChats] = useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  // need to track the error instead of just logging it to console, so i can show a user-friendly message in the UI
  // const [error, setError] = useState<string | null>(null);

  // 1. Fetch conversations, unread badges & pinned contacts on mount
  useEffect(() => {
    if (!currentUserId) return;

    setIsLoadingChats(true);
    //request at same time to get the latest chats, unread counts and pinned contacts for the current user
    Promise.all([
      /// those service requested from the backend to get the latest chats,
      //  unread counts 
      //  and pinned contacts for the current user //  from the backend
      chatService.getLatestChats(),
      chatService.getUnreadCounts(),
      chatService.getPinnedContacts(),
    ])
      .then(([chatsData, unreadData, pinnedData]) => {
        setChats(chatsData);
        setUnreadCounts(unreadData);
        if (Array.isArray(pinnedData)) {
          setPinnedContactIds(pinnedData.map((c) => c.id));
        }
      })
      .catch((err) => console.error("Error fetching chats:", err)) // setError("Failed to load chats. Please try again later.")
      .finally(() => setIsLoadingChats(false));
  }, [currentUserId]);

  // 2. Subscribe to socket events for real-time updates
  useEffect(() => {
    if (!currentUserId) return;

    return () => {};
  }, [currentUserId, selectedChat]);

  // 3. Fetch message history when selected chat changes
  useEffect(() => {
    if (!selectedChat || !currentUserId) return;

    setIsLoadingMessages(true);
    chatService
      .getMessages(selectedChat.id)
      .then((data) => {
        setMessages(data);
        // Clear unread badge locally for this chat
        setUnreadCounts((prev) => ({
          ...prev,
          [selectedChat.id]: 0,
        }));
        // Mark messages as read on the server and update notification context
        markAsRead(selectedChat.id);
        chatService.markChatAsRead(selectedChat.id)
          .then(() => void refreshUnread())
          .catch(() => {});
      })
      .catch((err) => console.error("Error fetching messages:", err))
      .finally(() => setIsLoadingMessages(false));
  }, [selectedChat, currentUserId, refreshUnread]); // later 

  // Socket event callbacks keep state updates and the UI components isolated.
  const handleSocketMessage = useCallback((newMessage: ChatMessage) => {
    setMessages((previous) => {
      if (previous.some((message) => message.id === newMessage.id)) {
        return previous;
      }

      if (newMessage.sender.id === currentUserId) {
        const optimisticIndex = previous.findIndex(
          (message) => message.id.startsWith("local-") && message.message === newMessage.message
        );

        if (optimisticIndex !== -1) {
          return previous.map((message, index) =>
            index === optimisticIndex ? newMessage : message
          );
        }
      }

      return [...previous, newMessage];
    });

    setChats((previous) => {
      const chatId = newMessage.chat?.id;
      if (!chatId) return previous;

      const updated = previous.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              updated_at: newMessage.created_at,
              lastMessage: {
                id: newMessage.id,
                message: newMessage.message,
                senderId: newMessage.sender.id,
                created_at: newMessage.created_at,
              },
            }
          : chat
      );

      return updated.sort((a, b) => {
        const timeA = new Date(a.lastMessage?.created_at || a.updated_at).getTime();
        const timeB = new Date(b.lastMessage?.created_at || b.updated_at).getTime();
        return timeB - timeA;
      });
    });

    if (newMessage.sender.id !== currentUserId) {
      const chatId = newMessage.chat?.id;

      if (chatId && selectedChat?.id !== chatId) {
        setUnreadCounts((previous) => ({
          ...previous,
          [chatId]: (previous[chatId] || 0) + 1,
        }));
      } else if (chatId) {
        setUnreadCounts((previous) => ({
          ...previous,
          [chatId]: 0,
        }));
      }
    }

    void chatService.getLatestChats().then(setChats).catch(() => {});
  }, [currentUserId, refreshUnread, selectedChat?.id]);

  const handleSocketNotification = useCallback((payload: { chatId: string }) => {
    if (selectedChat?.id !== payload.chatId) {
      setUnreadCounts((previous) => ({
        ...previous,
        [payload.chatId]: (previous[payload.chatId] || 0) + 1,
      }));
    }

    void refreshUnread();
    void chatService.getLatestChats().then(setChats).catch(() => {});
  }, [currentUserId, refreshUnread, selectedChat?.id]);

  const handleChatMarkedAsRead = useCallback((payload: { chatId: string }) => {
    setUnreadCounts((previous) => ({
      ...previous,
      [payload.chatId]: 0,
    }));
    void refreshUnread();
  }, [refreshUnread]);

  const {
    sendMessage: sendChatMessage,
    markAsRead,
    onlineUserIds,
  } = useChatSocket(
    currentUserId,
    selectedChat?.id ?? null,
    {
      onMessage: handleSocketMessage,
      onNotification: handleSocketNotification,
      onChatMarkedAsRead: handleChatMarkedAsRead,
    }
  );

  // 4. Send message optimistically
  const handleSendMessage = async (text: string) => {
    if (!selectedChat || !currentUserId) return;

    const targetChat = selectedChat;

    const optimisticMessage: ChatMessage = {
      id: `local-${Date.now()}`,
      message: text,
      isRead: false,
      sender: { id: currentUserId, email: user?.email || "me@ft.com" },
      created_at: new Date().toISOString(),
      chat: { id: targetChat.id },
    };

    setMessages((prev) => [...prev, optimisticMessage]);

    setChats((prev) => {
      const updated = prev.map((c) =>
        c.id === targetChat.id
          ? {
              ...c,
              updated_at: new Date().toISOString(),
              lastMessage: {
                id: optimisticMessage.id,
                message: text,
                senderId: currentUserId,
                created_at: new Date().toISOString(),
              },
            }
          : c
      );
      return updated.sort((a, b) => {
        const timeA = new Date(a.lastMessage?.created_at || a.updated_at).getTime();
        const timeB = new Date(b.lastMessage?.created_at || b.updated_at).getTime();
        return timeB - timeA;
      });
    });

    try {
      sendChatMessage(targetChat.id, text);
    } catch (err) {
      console.error("Failed to send message:", err);
      // Rollback: remove the optimistic message
      setMessages((prev) => prev.filter((m) => m.id !== optimisticMessage.id));
    }
  };

  // 5. Toggle Pin / Favorite contact
  const handleTogglePin = async (targetUserId: string) => {
    const isCurrentlyPinned = pinnedContactIds.includes(targetUserId);

    // Optimistically update pinned IDs
    setPinnedContactIds((prev) =>
      isCurrentlyPinned
        ? prev.filter((id) => id !== targetUserId)
        : [...prev, targetUserId]
    );

    try {
      if (isCurrentlyPinned) {
        await chatService.unpinContact(targetUserId);
      } else {
        await chatService.pinContact(targetUserId);
      }
    } catch (err) {
      console.error("Failed to update pin state:", err);
      // Rollback on failure
      setPinnedContactIds((prev) =>
        isCurrentlyPinned
          ? [...prev, targetUserId]
          : prev.filter((id) => id !== targetUserId)
      );
    }
  };

  // 6. Delete a message
  const handleDeleteMessage = async (messageId: string) => {
    if (!selectedChat || !currentUserId) return;

    // Optimistically remove from state
    setMessages((prev) => prev.filter((m) => m.id !== messageId));

    try {
      await chatService.deleteMessage(selectedChat.id, messageId);
    } catch (err) {
      console.error("Failed to delete message:", err);
      // Re-fetch to restore state if deletion failed
      chatService.getMessages(selectedChat.id).then(setMessages).catch(() => {});
    }
  };

  if (!currentUserId) {
    return (
      <div className="h-dvh flex items-center justify-center">
        <p className="text-muted-foreground text-sm">Please log in to access your messages.</p>
      </div>
    );
  }

  const isSelectedChatPinned = Boolean(
    selectedChat &&
      pinnedContactIds.includes(getOtherUser(selectedChat, currentUserId).id)
  );

  return (
    <div className="flex h-[calc(100dvh-65px)] min-h-0 w-full overflow-hidden border-t border-border">
      <div className={selectedChat ? "hidden h-full md:flex md:w-80 lg:w-96" : "flex h-full w-full md:w-80 lg:w-96"}>
        <ChatSidebar
          chats={chats}
          selectedChat={selectedChat}
          onSelectChat={setSelectedChat}
          unreadCounts={unreadCounts}
          currentUserId={currentUserId}
          isLoading={isLoadingChats}
          pinnedContactIds={pinnedContactIds}
          onTogglePin={handleTogglePin}
          onlineUserIds={onlineUserIds}
        />
      </div>

      <div className={selectedChat ? "flex min-w-0 flex-1" : "hidden min-w-0 md:flex md:flex-1"}>
        <ChatWindow
          chat={selectedChat}
          messages={messages}
          onSendMessage={handleSendMessage}
          currentUserId={currentUserId}
          isLoadingMessages={isLoadingMessages}
          isPinned={isSelectedChatPinned}
          onTogglePin={handleTogglePin}
          onDeleteMessage={handleDeleteMessage}
          onBack={() => setSelectedChat(null)}
          isPartnerOnline={
            selectedChat ? onlineUserIds.has(getOtherUser(selectedChat, currentUserId).id) : false
          }
        />
      </div>
    </div>
  );
}