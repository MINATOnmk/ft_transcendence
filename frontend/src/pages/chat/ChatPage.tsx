// import { useState } from "react";
// import ChatSidebar from "@/components/custom-ui/ChatSidebar";
// import ChatWindow from "@/components/custom-ui/ChatWindow";
// import { contacts, initialMessages } from "./chatData";


// export default function ChatPage() {
//  return (<h1>hello from chat</h1>)
// }

import { useState, useEffect } from "react";
    import { useAuth } from "@/context/useAuth";
    import { chatService } from "@/services/chatService";
    import type { ChatItem, ChatMessage } from "@/types/chat";
    import ChatSidebar from "@/components/custom-ui/ChatSidebar";
    import ChatWindow from "@/components/custom-ui/ChatWindow";
    
    export default function ChatPage() {
      const { user } = useAuth();
      const currentUserId = user?.id ?? user?.userId ?? "";
    
      const [chats, setChats] = useState<ChatItem[]>([]);
      const [selectedChat, setSelectedChat] = useState<ChatItem | null>(null);
      const [messages, setMessages] = useState<ChatMessage[]>([]);
      const [unreadCounts, setUnreadCounts] = useState<Record<string, number>>({});
    
      const [isLoadingChats, setIsLoadingChats] = useState(true);
      const [isLoadingMessages, setIsLoadingMessages] = useState(false);

      // 1. Fetch conversations & unread badges on mount
      useEffect(() => {
        if (!currentUserId) return;

        setIsLoadingChats(true);
        Promise.all([
          chatService.getLatestChats(currentUserId),
          chatService.getUnreadCounts(currentUserId),
        ])
          .then(([chatsData, unreadData]) => {
            setChats(chatsData);
            setUnreadCounts(unreadData);
          })
          .catch((err) => console.error("Error fetching chats:", err))
          .finally(() => setIsLoadingChats(false));
      }, [currentUserId]);

      // 2. Fetch message history when selected chat changes
      useEffect(() => {
        if (!selectedChat || !currentUserId) return;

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
            // Mark messages as read on the server
            chatService.markChatAsRead(selectedChat.id, currentUserId).catch(() => {});
          })
          .catch((err) => console.error("Error fetching messages:", err))
          .finally(() => setIsLoadingMessages(false));
      }, [selectedChat, currentUserId]);

      // 3. Phase 1 Mock Send: Append message optimistically to local state
    const handleSendMessage = async (text: string) => {
      if (!selectedChat || !currentUserId) return;

      const optimisticMessage: ChatMessage = {
        id: `local-${Date.now()}`,
        message: text,
        isRead: false,
        sender: { id: currentUserId, email: user?.email || "me@ft.com" },
        created_at: new Date().toISOString(),
        chat: { id: selectedChat.id },
      };

      setMessages((prev) => [...prev, optimisticMessage]);

      setChats((prev) =>
        prev.map((c) =>
          c.id === selectedChat.id ? { ...c, updated_at: new Date().toISOString() } : c
        )
      );

      try {
        const saved = await chatService.sendMessage(selectedChat.id, currentUserId, text);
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

      if (!currentUserId) {
        return (
          <div className="h-screen flex items-center justify-center">
            <p className="text-muted-foreground text-sm">Please log in to access your messages.</p>
          </div>
        );
      }

      return (
        <div className="flex h-[calc(100vh-65px)] w-full overflow-hidden border-t border-border">
          <ChatSidebar
            chats={chats}
            selectedChat={selectedChat}
            onSelectChat={setSelectedChat}
            unreadCounts={unreadCounts}
            currentUserId={currentUserId}
            isLoading={isLoadingChats}
          />
          <ChatWindow
            chat={selectedChat}
            messages={messages}
            onSendMessage={handleSendMessage}
            currentUserId={currentUserId}
            isLoadingMessages={isLoadingMessages}
          />
        </div>
      );
    }