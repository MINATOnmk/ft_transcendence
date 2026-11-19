// import { useState } from "react";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import type { Message } from "@/pages/chat/chatData";

//import { useEffect, useRef, useState } from "react"

import { useState, useRef, useEffect } from "react";
    import { Send, MessageSquare, Loader2, CheckCheck } from "lucide-react";
    import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
    import { Button } from "@/components/ui/button";
    import { Input } from "@/components/ui/input";
    import { ScrollArea } from "@/components/ui/scroll-area";
    import { getOtherUser, type ChatItem, type ChatMessage } from "@/types/chat";
    import { cn } from "cn";
    
    interface ChatWindowProps {
      chat: ChatItem | null;
      messages: ChatMessage[];
      onSendMessage: (text: string) => void;
      currentUserId: string;
      isLoadingMessages: boolean;
    }
    
    export default function ChatWindow({
      chat,
      messages,
      onSendMessage,
      currentUserId,
      isLoadingMessages,
    }: ChatWindowProps) {
      const [inputText, setInputText] = useState("");
      const messagesEndRef = useRef<HTMLDivElement>(null);
    
      // Auto-scroll to bottom whenever messages update
      useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, [messages, isLoadingMessages]);
    
      const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputText.trim()) return;
        onSendMessage(inputText);
        setInputText("");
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
          ? `${partner.firstName} ${partner.lastName}`
          : partner.email;
      const initials = (partner.email || "??").slice(0, 2).toUpperCase();
    
      return (
        <div className="flex-1 flex flex-col h-full bg-background">
          {/* Header */}
          <div className="h-16 border-b border-border px-6 flex items-center justify-between bg-card shrink-0">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={partner.avatar} />
                <AvatarFallback className="bg-muted font-bold text-xs">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-sm font-semibold text-foreground leading-none">
                  {displayName}
                </h3>
                <p className="text-xs text-muted-foreground mt-1 capitalize">
                  {partner.role ? partner.role.toLowerCase() : "User"}
                </p>
              </div>
            </div>
          </div>
    
          {/* Message Feed */}
          <ScrollArea className="flex-1 p-4 lg:p-6">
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
                      className={cn("flex flex-col", isMe ? "items-end" : "items-start")}
                    >
                      <div
                        className={cn(
                          "max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-xs break-words",
                          isMe
                            ? "bg-brand text-white rounded-br-xs"
                            : "bg-muted text-foreground rounded-bl-xs"
                        )}
                      >
                        <p className="whitespace-pre-wrap">{msg.message}</p>
                      </div>
                      <div className="flex items-center gap-1 mt-1 px-1">
                        <span className="text-[10px] text-muted-foreground">{timeString}</span>
                        {isMe && (
                          <CheckCheck
                            className={cn(
                              "h-3 w-3",
                              msg.isRead ? "text-brand" : "text-muted-foreground/60"
                            )}
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>
            )}
          </ScrollArea>
    
          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-border bg-card flex items-center gap-2"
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