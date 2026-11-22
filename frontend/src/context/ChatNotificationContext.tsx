import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  type ReactNode,
} from "react";
import { useAuth } from "./useAuth";
import { chatService } from "@/services/chatService";

interface ChatNotificationContextType {
  unreadCount: number;
  hasNotification: boolean;
  clearNotification: () => void;
  refreshUnread: () => Promise<void>;
}

const ChatNotificationContext = createContext<ChatNotificationContextType | null>(null);

export function ChatNotificationProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const currentUserId = user?.id ?? user?.userId ?? "";

  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [hasNotification, setHasNotification] = useState<boolean>(false);

  const lastKnownCountRef = useRef<number>(0);
  const dismissedCountRef = useRef<number>(0);

  const fetchUnread = useCallback(async () => {
    if (!currentUserId) return;
    try {
      const countsMap = await chatService.getUnreadCounts(currentUserId);
      const total = Object.values(countsMap).reduce((sum, count) => sum + count, 0);
      setUnreadCount(total);

      // If new messages arrived (total is greater than when dismissed), show notification!
      if (total > dismissedCountRef.current && total > 0) {
        setHasNotification(true);
      } else if (total === 0) {
        setHasNotification(false);
        dismissedCountRef.current = 0;
      }
      lastKnownCountRef.current = total;
    } catch {
      // Silently catch polling errors
    }
  }, [currentUserId]);

  // Initial fetch and polling every 5 seconds
  useEffect(() => {
    if (!currentUserId) {
      setUnreadCount(0);
      setHasNotification(false);
      lastKnownCountRef.current = 0;
      dismissedCountRef.current = 0;
      return;
    }

    fetchUnread();
    const interval = setInterval(fetchUnread, 5000);
    return () => clearInterval(interval);
  }, [currentUserId, fetchUnread]);

  // When user clicks the Chat button in sidebar:
  const clearNotification = useCallback(() => {
    setHasNotification(false);
    dismissedCountRef.current = lastKnownCountRef.current;
  }, []);

  return (
    <ChatNotificationContext.Provider
      value={{
        unreadCount,
        hasNotification,
        clearNotification,
        refreshUnread: fetchUnread,
      }}
    >
      {children}
    </ChatNotificationContext.Provider>
  );
}

export function useChatNotification() {
  const context = useContext(ChatNotificationContext);
  if (!context) {
    throw new Error("useChatNotification must be used within a ChatNotificationProvider");
  }
  return context;
}
