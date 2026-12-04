import { useState, useMemo } from "react";
import { Search, MessageSquare, Loader2, Pin } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getOtherUser, type ChatItem } from "@/types/chat";
import { cn } from "cn";

interface ChatSidebarProps {
  chats: ChatItem[];
  selectedChat: ChatItem | null;
  onSelectChat: (chat: ChatItem) => void;
  unreadCounts: Record<string, number>;
  currentUserId: string;
  isLoading: boolean;
  pinnedContactIds?: string[];
  onTogglePin?: (targetUserId: string) => void;
  onlineUserIds?: ReadonlySet<string>;
}

export default function ChatSidebar({
  chats,
  selectedChat,
  onSelectChat,
  unreadCounts,
  currentUserId,
  isLoading,
  pinnedContactIds = [],
  onTogglePin,
  onlineUserIds,
}: ChatSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "pinned" | "unpinned">("all");

  const getRoleBadge = (role?: string) => {
    switch (role) {
      case "doctor":
        return (
          <Badge
            variant="secondary"
            className="bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 text-[10px] px-1.5 py-0 h-4 font-medium"
          >
            Doctor
          </Badge>
        );
      case "reception_employe":
        return (
          <Badge
            variant="secondary"
            className="bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 text-[10px] px-1.5 py-0 h-4 font-medium"
          >
            Reception
          </Badge>
        );
      case "clinic_admin":
        return (
          <Badge
            variant="secondary"
            className="bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300 text-[10px] px-1.5 py-0 h-4 font-medium"
          >
            Admin
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4 font-medium">
            Staff
          </Badge>
        );
    }
  };

  const getDisplayName = (user: { firstName?: string; lastName?: string; email?: string; role?: string }) => {
    if (user.firstName && user.lastName) {
      const prefix = user.role === "doctor" ? "Dr. " : "";
      return `${prefix}${user.firstName} ${user.lastName}`;
    }
    return user.email || "Unknown";
  };

  const getInitials = (user: { firstName?: string; lastName?: string; email?: string }) => {
    if (user.firstName && user.lastName) {
      return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
    }
    return (user.email || "??").slice(0, 2).toUpperCase();
  };

  const formatTimeOrDate = (dateString?: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "";

    const now = new Date();
    const isToday =
      date.getDate() === now.getDate() &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear();

    if (isToday) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }

    const yesterday = new Date();
    yesterday.setDate(now.getDate() - 1);
    const isYesterday =
      date.getDate() === yesterday.getDate() &&
      date.getMonth() === yesterday.getMonth() &&
      date.getFullYear() === yesterday.getFullYear();

    if (isYesterday) {
      return "Yesterday";
    }

    return date.toLocaleDateString([], { month: "short", day: "numeric" });
  };

  const filteredChats = useMemo(() => {
    return chats.filter((chat) => {
      const partner = getOtherUser(chat, currentUserId);
      const query = searchQuery.toLowerCase();
      const email = partner.email?.toLowerCase() || "";
      const name = `${partner.firstName || ""} ${partner.lastName || ""}`.toLowerCase();
      return email.includes(query) || name.includes(query);
    });
  }, [chats, currentUserId, searchQuery]);

  const { pinnedChats, unpinnedChats } = useMemo(() => {
    const pinned: ChatItem[] = [];
    const unpinned: ChatItem[] = [];

    filteredChats.forEach((chat) => {
      const partner = getOtherUser(chat, currentUserId);
      if (pinnedContactIds.includes(partner.id)) {
        pinned.push(chat);
      } else {
        unpinned.push(chat);
      }
    });

    return { pinnedChats: pinned, unpinnedChats: unpinned };
  }, [filteredChats, pinnedContactIds, currentUserId]);

  const renderChatItem = (chat: ChatItem, isPinned: boolean) => {
    const partner = getOtherUser(chat, currentUserId);
    const unread = unreadCounts[chat.id] || 0;
    const isSelected = selectedChat?.id === chat.id;
    const displayName = getDisplayName(partner);
    const initials = getInitials(partner);
    const isOnline = onlineUserIds?.has(partner.id) ?? false;

    const lastMessage = chat.lastMessage;
    const isMe = lastMessage?.senderId === currentUserId;
    const timestamp = lastMessage?.created_at || chat.updated_at;

    return (
      <div
        key={chat.id}
        onClick={() => onSelectChat(chat)}
        className={cn(
          "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors cursor-pointer group relative",
          isSelected
            ? "bg-brand/10 text-brand dark:bg-brand/20"
            : isPinned
            ? "bg-amber-500/5 hover:bg-amber-500/10 text-foreground"
            : "hover:bg-muted/60 text-foreground"
        )}
      >
        {/* Avatar */}
        <div className="relative shrink-0">
          <Avatar className="h-10 w-10">
            <AvatarImage src={partner.avatar} />
            <AvatarFallback className="bg-muted font-semibold text-xs">
              {initials}
            </AvatarFallback>
          </Avatar>
          {isPinned && (
            <span className="absolute -top-1 -right-1 bg-amber-500 text-white rounded-full p-0.5 shadow-xs">
              <Pin className="h-2.5 w-2.5 fill-white" />
            </span>
          )}
          {isOnline && (
            <span
              className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 ring-2 ring-background"
              aria-label="Online"
              title="Online"
            />
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          {/* Top row: Name, Role Badge, Pin & Time */}
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1.5 min-w-0 truncate">
              <span className="text-sm font-semibold truncate text-foreground">
                {displayName}
              </span>
              {getRoleBadge(partner.role)}
            </div>
            <div className="flex items-center gap-1 shrink-0 ml-1">
              {onTogglePin && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onTogglePin(partner.id);
                  }}
                  className={cn(
                    "p-1 rounded-md transition-all cursor-pointer",
                    isPinned
                      ? "text-amber-500 hover:text-amber-600 hover:bg-amber-100 dark:hover:bg-amber-950/40"
                      : "text-muted-foreground/40 hover:text-amber-500 hover:bg-muted opacity-0 group-hover:opacity-100"
                  )}
                  title={isPinned ? "Unpin conversation" : "Pin conversation"}
                >
                  <Pin className={cn("h-3.5 w-3.5", isPinned && "fill-amber-500")} />
                </button>
              )}
              {timestamp && (
                <span className="text-[11px] text-muted-foreground whitespace-nowrap">
                  {formatTimeOrDate(timestamp)}
                </span>
              )}
            </div>
          </div>

          {/* Bottom row: Last Message Preview & Unread badge */}
          <div className="flex items-center justify-between gap-2 mt-1">
            <p
              className={cn(
                "text-xs truncate flex-1",
                unread > 0
                  ? "font-medium text-foreground"
                  : "text-muted-foreground"
              )}
            >
              {lastMessage ? (
                <>
                  <span className="text-muted-foreground/80 font-normal">
                    {isMe ? "You: " : ""}
                  </span>
                  <span>{lastMessage.message}</span>
                </>
              ) : (
                <span className="italic text-muted-foreground/60">
                  No messages yet
                </span>
              )}
            </p>
            {unread > 0 && (
              <Badge
                variant="default"
                className="bg-brand text-white text-[10px] px-1.5 py-0 h-4 min-w-4 rounded-full flex items-center justify-center font-bold shrink-0"
              >
                {unread}
              </Badge>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <aside className="w-full md:w-80 lg:w-96 border-r border-border bg-card flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-foreground">Messages</h2>
            <span className="text-xs text-muted-foreground">
              {chats.length} {chats.length === 1 ? "conversation" : "conversations"}
            </span>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-1.5 p-1 bg-muted/60 rounded-lg text-xs font-medium">
          <button
            onClick={() => setActiveTab("all")}
            className={cn(
              "flex-1 py-1 rounded-md transition-all text-center cursor-pointer",
              activeTab === "all"
                ? "bg-background text-foreground shadow-xs font-semibold"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            All ({filteredChats.length})
          </button>
          <button
            onClick={() => setActiveTab("pinned")}
            className={cn(
              "flex-1 py-1 rounded-md transition-all text-center cursor-pointer",
              activeTab === "pinned"
                ? "bg-background text-foreground shadow-xs font-semibold"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Pinned ({pinnedChats.length})
          </button>
          <button
            onClick={() => setActiveTab("unpinned")}
            className={cn(
              "flex-1 py-1 rounded-md transition-all text-center cursor-pointer",
              activeTab === "unpinned"
                ? "bg-background text-foreground shadow-xs font-semibold"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Unpinned ({unpinnedChats.length})
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search conversations & staff..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 bg-background h-9 text-sm"
          />
        </div>
      </div>

      {/* Main List */}
      <ScrollArea className="flex-1">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-8 text-muted-foreground gap-2">
            <Loader2 className="h-6 w-6 animate-spin text-brand" />
            <span className="text-xs">Loading conversations...</span>
          </div>
        ) : (
          <div className="p-2 space-y-3">
            {/* 1. All Conversations (mixed between pinned and unpinned) */}
            {activeTab === "all" && (
              filteredChats.length > 0 ? (
                <div className="space-y-1">
                  {filteredChats.map((chat) => {
                    const partner = getOtherUser(chat, currentUserId);
                    const isPinned = pinnedContactIds.includes(partner.id);
                    return renderChatItem(chat, isPinned);
                  })}
                </div>
              ) : (
                <div className="p-8 text-center text-muted-foreground space-y-2">
                  <MessageSquare className="h-8 w-8 mx-auto opacity-40" />
                  <p className="text-sm font-medium">No conversations found</p>
                  <p className="text-xs">
                    {searchQuery
                      ? `No conversations matching "${searchQuery}"`
                      : "No conversations available."}
                  </p>
                </div>
              )
            )}

            {/* 2. Pinned Chats Section */}
            {activeTab === "pinned" && (
              pinnedChats.length > 0 ? (
                <div className="space-y-1">
                  {pinnedChats.map((chat) => renderChatItem(chat, true))}
                </div>
              ) : (
                <div className="p-8 text-center text-muted-foreground space-y-2">
                  <Pin className="h-8 w-8 mx-auto opacity-40 text-amber-500" />
                  <p className="text-sm font-medium">No pinned conversations</p>
                  <p className="text-xs">
                    {searchQuery
                      ? `No pinned conversations matching "${searchQuery}"`
                      : "Click the pin icon on any conversation to pin it here."}
                  </p>
                </div>
              )
            )}

            {/* 3. Unpinned Conversations Section */}
            {activeTab === "unpinned" && (
              unpinnedChats.length > 0 ? (
                <div className="space-y-1">
                  {unpinnedChats.map((chat) => renderChatItem(chat, false))}
                </div>
              ) : (
                <div className="p-8 text-center text-muted-foreground space-y-2">
                  <MessageSquare className="h-8 w-8 mx-auto opacity-40" />
                  <p className="text-sm font-medium">No unpinned conversations</p>
                  <p className="text-xs">
                    {searchQuery
                      ? `No unpinned conversations matching "${searchQuery}"`
                      : "All your active conversations are currently pinned."}
                  </p>
                </div>
              )
            )}
          </div>
        )}
      </ScrollArea>
    </aside>
  );
}
