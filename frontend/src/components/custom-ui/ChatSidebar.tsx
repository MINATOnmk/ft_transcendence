// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { Badge } from "@/components/ui/badge";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import type { Contact } from "@/pages/chat/chatData";

  import { useState, useMemo } from "react";
    import { Search, MessageSquare, Loader2 } from "lucide-react";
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
    }
    
    export default function ChatSidebar({
      chats,
      selectedChat,
      onSelectChat,
      unreadCounts,
      currentUserId,
      isLoading,
    }: ChatSidebarProps) {
      const [searchQuery, setSearchQuery] = useState("");
    
      const filteredChats = useMemo(() => {
        return chats.filter((chat) => {
          const partner = getOtherUser(chat, currentUserId);
          const query = searchQuery.toLowerCase();
          const email = partner.email?.toLowerCase() || "";
          const name = `${partner.firstName || ""} ${partner.lastName || ""}`.toLowerCase();
          return email.includes(query) || name.includes(query);
        });
      }, [chats, currentUserId, searchQuery]);
    
      return (
        <aside className="w-full md:w-80 lg:w-96 border-r border-border bg-card flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-border space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight text-foreground">Messages</h2>
              <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full font-medium">
                {chats.length} conversations
              </span>
            </div>
    
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 bg-background h-9 text-sm"
              />
            </div>
          </div>
    
          {/* Conversation List */}
          <ScrollArea className="flex-1">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center p-8 text-muted-foreground gap-2">
                <Loader2 className="h-6 w-6 animate-spin text-brand" />
                <span className="text-xs">Loading conversations...</span>
              </div>
            ) : filteredChats.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground space-y-2">
                <MessageSquare className="h-8 w-8 mx-auto opacity-40" />
                <p className="text-sm font-medium">No conversations found</p>
              </div>
            ) : (
              <div className="p-2 space-y-1">
                {filteredChats.map((chat) => {
                  const partner = getOtherUser(chat, currentUserId);
                  const unread = unreadCounts[chat.id] || 0;
                  const isSelected = selectedChat?.id === chat.id;
                  const displayName =
                    partner.firstName && partner.lastName
                      ? `${partner.firstName} ${partner.lastName}`
                      : partner.email;
                  const initials = (partner.email || "??").slice(0, 2).toUpperCase();
    
                  return (
                    <button
                      key={chat.id}
                      onClick={() => onSelectChat(chat)}
                      className={cn(
                        "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors cursor-pointer",
                        isSelected
                          ? "bg-brand/10 text-brand dark:bg-brand/20"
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
                      </div>
    
                      {/* Chat Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold truncate text-foreground">
                            {displayName}
                          </p>
                          {chat.updated_at && (
                            <span className="text-[11px] text-muted-foreground ml-1 shrink-0">
                              {new Date(chat.updated_at).toLocaleDateString([], {
                                month: "short",
                                day: "numeric",
                              })}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between mt-0.5">
                          <span className="text-xs text-muted-foreground truncate">
                            {partner.role ? partner.role.toLowerCase() : "Direct Message"}
                          </span>
                          {unread > 0 && (
                            <Badge
                              variant="default"
                              className="bg-brand text-white text-[10px] px-1.5 py-0 h-4 min-w-4 rounded-full flex items-center justify-center font-bold"
                            >
                              {unread}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </ScrollArea>
        </aside>
      );
    }