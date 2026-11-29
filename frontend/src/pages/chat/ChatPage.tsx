import { useState, useEffect } from "react";
import { useAuth } from "@/context/useAuth";
import { chatService } from "@/services/chatService";
import { getOtherUser, type ChatItem, type ChatMessage } from "@/types/chat";
import ChatSidebar from "@/components/custom-ui/ChatSidebar";
import ChatWindow from "@/components/custom-ui/ChatWindow";
import { useChatNotification } from "@/context/ChatNotificationContext";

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
      chatService.getLatestChats(currentUserId),
      chatService.getUnreadCounts(currentUserId),
      chatService.getPinnedContacts(currentUserId),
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

  // Periodic background refresh for chats & messages when on chat page
  useEffect(() => {
    if (!currentUserId) return;

    const interval = setInterval(() => {
      Promise.all([
        chatService.getLatestChats(currentUserId),
        chatService.getUnreadCounts(currentUserId),
      ])
        .then(([chatsData, unreadData]) => {
          setChats(chatsData);
          setUnreadCounts(unreadData);
        })
        .catch(() => {});
      // If a chat is selected, refresh its messages as well 
      if (selectedChat && !selectedChat.id.startsWith("temp-")) {
        chatService
          .getMessages(selectedChat.id, currentUserId)
          .then((data) => {
            setMessages((prev) => {
              //check if the last message is the same as before,
              //  if so, dont update the state to avoid re-renders
              if (prev.length === data.length) {
                const prevLast = prev[prev.length - 1];
                const dataLast = data[data.length - 1];
                if (
                  prevLast?.id === dataLast?.id &&
                  prevLast?.message === dataLast?.message &&
                  prevLast?.isRead === dataLast?.isRead
                ) {
                  return prev;
                }
              }
              return data;
            });
            // mark messages as read on the server and update notification context
            chatService
              .markChatAsRead(selectedChat.id, currentUserId)
              .then(() => refreshUnread())
              .catch(() => {});
          })
          .catch(() => {});
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [currentUserId, selectedChat, refreshUnread]);

  // 2. Fetch message history when selected chat changes
  useEffect(() => {
    if (!selectedChat || !currentUserId) return;

    // If it's a pending optimistic chat without an ID on server yet, skip fetching messages
    if (selectedChat.id.startsWith("temp-")) {
      setMessages([]);
      return;
    }

    setIsLoadingMessages(true);
    chatService
      .getMessages(selectedChat.id, currentUserId)
      .then((data) => {
        setMessages(data);
        // Clear unread badge locally for this chat
        setUnreadCounts((prev) => ({
          ...prev,
          [selectedChat.id]: 0,
        }));
        // Mark messages as read on the server and update notification context
        chatService
          .markChatAsRead(selectedChat.id, currentUserId)
          .then(() => refreshUnread())
          .catch(() => {});
      })
      .catch((err) => console.error("Error fetching messages:", err))
      .finally(() => setIsLoadingMessages(false));
  }, [selectedChat, currentUserId, refreshUnread]);

  // 3. Send message optimistically
  const handleSendMessage = async (text: string) => {
    if (!selectedChat || !currentUserId) return;

    let targetChat = selectedChat;

    // If chat has not been created in backend yet, create it now
    if (targetChat.id.startsWith("temp-")) {
      try {
        const partner = getOtherUser(targetChat, currentUserId);
        const created = await chatService.createChat(currentUserId, partner.id);
        targetChat = created;
        setSelectedChat(created);
        setChats((prev) => [created, ...prev.filter((c) => c.id !== created.id && c.id !== selectedChat.id)]);
      } catch (err) {
        console.error("Failed to initialize chat before sending:", err);
        return;
      }
    }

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
      const saved = await chatService.sendMessage(targetChat.id, currentUserId, text);
      // Replace the optimistic message with the real one from the server
      setMessages((prev) =>
        prev.map((m) => (m.id === optimisticMessage.id ? saved : m))
      );
    } catch (err) {
      console.error("Failed to send message:", err);
      // Rollback: remove the optimistic message
      setMessages((prev) => prev.filter((m) => m.id !== optimisticMessage.id));
    }
  };

  // 4. Toggle Pin / Favorite contact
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
        await chatService.unpinContact(currentUserId, targetUserId);
      } else {
        await chatService.pinContact(currentUserId, targetUserId);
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

  // 5. Delete a message
  const handleDeleteMessage = async (messageId: string) => {
    if (!selectedChat || !currentUserId) return;

    // Optimistically remove from state
    setMessages((prev) => prev.filter((m) => m.id !== messageId));

    try {
      await chatService.deleteMessage(selectedChat.id, messageId, currentUserId);
    } catch (err) {
      console.error("Failed to delete message:", err);
      // Re-fetch to restore state if deletion failed
      chatService.getMessages(selectedChat.id, currentUserId).then(setMessages).catch(() => {});
    }
  };

  if (!currentUserId) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-muted-foreground text-sm">Please log in to access your messages.</p>
      </div>
    );
  }

  const isSelectedChatPinned = Boolean(
    selectedChat &&
      pinnedContactIds.includes(getOtherUser(selectedChat, currentUserId).id)
  );

  return (
    <div className="flex h-[calc(100vh-65px)] w-full overflow-hidden border-t border-border">
      <ChatSidebar
        chats={chats}
        selectedChat={selectedChat}
        onSelectChat={setSelectedChat}
        unreadCounts={unreadCounts}
        currentUserId={currentUserId}
        isLoading={isLoadingChats}
        pinnedContactIds={pinnedContactIds}
        onTogglePin={handleTogglePin}
      />
      <ChatWindow
        chat={selectedChat}
        messages={messages}
        onSendMessage={handleSendMessage}
        currentUserId={currentUserId}
        isLoadingMessages={isLoadingMessages}
        isPinned={isSelectedChatPinned}
        onTogglePin={handleTogglePin}
        onDeleteMessage={handleDeleteMessage}
      />
    </div>
  );
}