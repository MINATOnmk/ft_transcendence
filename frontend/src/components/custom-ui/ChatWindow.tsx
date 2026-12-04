import { useState, useRef, useEffect, useCallback } from "react";
import { Send, MessageSquare, Loader2, Pin, ChevronDown, Trash2, ChevronLeft } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getOtherUser, type ChatItem, type ChatMessage } from "@/types/chat";
import { cn } from "cn";

interface ChatWindowProps {
  chat: ChatItem | null;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  currentUserId: string;
  isLoadingMessages: boolean;
  isPinned?: boolean;
  onTogglePin?: (targetUserId: string) => void;
  onDeleteMessage?: (messageId: string) => void;
  onBack?: () => void;
  isPartnerOnline?: boolean;
}

export default function ChatWindow({
  chat,
  messages,
  onSendMessage,
  currentUserId,
  isLoadingMessages,
  isPinned = false,
  onTogglePin,
  onDeleteMessage,
  onBack,
  isPartnerOnline = false,
}: ChatWindowProps) {
  const [inputText, setInputText] = useState("");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isAtBottomRef = useRef(true);
  const [showScrollBottomBtn, setShowScrollBottomBtn] = useState(false);
  const prevChatIdRef = useRef<string | null>(null);
  const prevMessagesLengthRef = useRef(0);

  const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior,
      });
      isAtBottomRef.current = true;
      setShowScrollBottomBtn(false);
    }
  }, []);

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const distanceFromBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
    const atBottom = distanceFromBottom <= 100;
    isAtBottomRef.current = atBottom;
    setShowScrollBottomBtn(!atBottom && container.scrollHeight > container.clientHeight);
  };

  // Scroll to bottom when opening/switching chats
  useEffect(() => {
    if (chat?.id !== prevChatIdRef.current) {
      prevChatIdRef.current = chat?.id ?? null;
      prevMessagesLengthRef.current = 0;
      isAtBottomRef.current = true;
      setShowScrollBottomBtn(false);
      requestAnimationFrame(() => {
        scrollToBottom("auto");
      });
    }
  }, [chat?.id, scrollToBottom]);

  // When messages update
  useEffect(() => {
    if (!messages.length) {
      prevMessagesLengthRef.current = 0;
      return;
    }

    const prevLen = prevMessagesLengthRef.current;
    prevMessagesLengthRef.current = messages.length;

    // First time messages load for this chat
    if (prevLen === 0) {
      requestAnimationFrame(() => {
        scrollToBottom("auto");
      });
      return;
    }

    const lastMessage = messages[messages.length - 1];
    const isSentByMe = lastMessage?.sender?.id === currentUserId;

    // Only auto-scroll down if user was already at the bottom or sent the message themselves
    if (isSentByMe || isAtBottomRef.current) {
      requestAnimationFrame(() => {
        scrollToBottom("smooth");
      });
    }
  }, [messages, currentUserId, scrollToBottom]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText("");
    isAtBottomRef.current = true;
  };

  // When no chat is selected
  if (!chat) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-muted/20 text-muted-foreground p-6">
        <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <MessageSquare className="h-8 w-8 text-muted-foreground/60" />
        </div>
        <h3 className="text-lg font-semibold text-foreground">No Chat Selected</h3>
        <p className="text-sm text-muted-foreground text-center max-w-sm mt-1">
          Select a conversation from the sidebar to view messages.
        </p>
      </div>
    );
  }

  const partner = getOtherUser(chat, currentUserId);
  const displayName =
    partner.firstName && partner.lastName
      ? `${partner.role === "doctor" ? "Dr. " : ""}${partner.firstName} ${partner.lastName}`
      : partner.email;
  const initials =
    partner.firstName && partner.lastName
      ? `${partner.firstName[0]}${partner.lastName[0]}`.toUpperCase()
      : (partner.email || "??").slice(0, 2).toUpperCase();

  const roleLabel =
    partner.role === "doctor"
      ? "Doctor"
      : partner.role === "reception_employe"
      ? "Receptionist"
      : partner.role === "clinic_admin"
      ? "Clinic Administrator"
      : partner.role || "Staff";

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 overflow-hidden bg-background relative">
      {/* Header */}
      <div className="h-16 border-b border-border px-6 flex items-center justify-between bg-card shrink-0">
        <div className="flex items-center gap-3">
          {onBack && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="md:hidden"
              aria-label="Back to conversations"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
          )}
          <div className="relative">
            <Avatar className="h-10 w-10">
              <AvatarImage src={partner.avatar} />
              <AvatarFallback className="bg-muted font-bold text-xs">
                {initials}
              </AvatarFallback>
            </Avatar>
            {isPinned && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-white rounded-full p-0.5 shadow-xs">
                <Pin className="h-2.5 w-2.5 fill-white" />
              </span>
            )}
            {isPartnerOnline && (
              <span
                className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 ring-2 ring-background"
                aria-label="Online"
                title="Online"
              />
            )}
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground leading-none flex items-center gap-1.5">
              <span>{displayName}</span>
            </h3>
            <p className="text-xs text-muted-foreground mt-1">
              {roleLabel}
              <span className={isPartnerOnline ? "text-green-600" : ""}>
                {" · "}{isPartnerOnline ? "Online" : "Offline"}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onTogglePin && (
            <Button
              variant={isPinned ? "secondary" : "outline"}
              size="sm"
              onClick={() => onTogglePin(partner.id)}
              className={cn(
                "h-8 gap-1.5 text-xs font-medium cursor-pointer transition-colors",
                isPinned
                  ? "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-400"
                  : "text-muted-foreground hover:text-amber-600 hover:border-amber-300"
              )}
              title={isPinned ? "Unpin conversation" : "Pin conversation to top"}
            >
              <Pin className={cn("h-3.5 w-3.5", isPinned && "fill-amber-500 text-amber-500")} />
              <span>{isPinned ? "Pinned" : "Pin"}</span>
            </Button>
          )}
        </div>
      </div>

      {/* Message Feed - scrollable container */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex-1 min-h-0 overflow-y-auto p-4 lg:p-6"
      >
        {isLoadingMessages ? (
          <div className="h-full flex flex-col items-center justify-center p-8 text-muted-foreground gap-2">
            <Loader2 className="h-6 w-6 animate-spin text-brand" />
            <span className="text-xs">Loading message history...</span>
          </div>
        ) : messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 text-muted-foreground space-y-1">
            <p className="text-sm font-medium">No messages yet</p>
            <p className="text-xs">Say hello to start the conversation!</p>
          </div>
        ) : (
          <div className="space-y-4 max-w-3xl mx-auto">
            {messages.map((msg) => {
              const isMe = msg.sender.id === currentUserId;
              const timeString = new Date(msg.created_at).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              });

              return (
                <div
                  key={msg.id}
                  className={cn("flex flex-col group relative", isMe ? "items-end" : "items-start")}
                >
                  <div
                    className={cn(
                      "max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-xs break-words relative",
                      isMe
                        ? "bg-brand text-white rounded-br-xs"
                        : "bg-muted text-foreground rounded-bl-xs"
                    )}
                  >
                    <p className="whitespace-pre-wrap">{msg.message}</p>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1 px-1">
                    <span className="text-[10px] text-muted-foreground">{timeString}</span>
                    {onDeleteMessage && isMe && (
                      <button
                        type="button"
                        onClick={() => onDeleteMessage(msg.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded text-muted-foreground/60 hover:text-destructive cursor-pointer"
                        title="Delete message"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Scroll to Bottom button when scrolled up */}
      {showScrollBottomBtn && (
        <button
          type="button"
          onClick={() => scrollToBottom("smooth")}
          className="absolute bottom-20 right-8 z-10 bg-background/95 hover:bg-background border border-border shadow-lg rounded-full px-3 py-1.5 text-foreground transition-all duration-200 cursor-pointer flex items-center gap-1.5 text-xs font-medium"
          title="Scroll to bottom"
        >
          <ChevronDown className="h-4 w-4 text-brand animate-bounce" />
          <span>Latest</span>
        </button>
      )}

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="p-3 border-t border-border bg-card flex items-center gap-2 shrink-0"
      >
        <Input
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 h-10 bg-background"
        />
        <Button
          type="submit"
          disabled={!inputText.trim()}
          className="h-10 px-4 bg-brand hover:bg-brand/90 text-white cursor-pointer"
        >
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
