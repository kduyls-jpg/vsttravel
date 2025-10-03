"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Image as ImageIcon, ArrowLeft } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import type { CommunityGroup, GroupMessage } from "@/lib/types";
import { format } from "date-fns";
import { vi } from "date-fns/locale";

const MESSAGES_KEY = "vst_group_messages";

function getMessages(groupId: string): GroupMessage[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(`${MESSAGES_KEY}_${groupId}`);
  return data ? JSON.parse(data) : [];
}

function saveMessages(groupId: string, messages: GroupMessage[]) {
  localStorage.setItem(`${MESSAGES_KEY}_${groupId}`, JSON.stringify(messages));
}

interface GroupChatProps {
  group: CommunityGroup;
  onBack: () => void;
}

export function GroupChat({ group, onBack }: GroupChatProps) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<GroupMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMessages(getMessages(group.id));
  }, [group.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    if (e.target) e.target.value = "";
  };

  const handleSendMessage = () => {
    if ((!newMessage.trim() && !imagePreview) || !user) return;

    const message: GroupMessage = {
      id: Date.now().toString(),
      groupId: group.id,
      userId: user.id,
      userName: user.username,
      userAvatar: user.avatar || "",
      content: newMessage,
      image: imagePreview || undefined,
      createdAt: new Date(),
    };

    const updatedMessages = [...messages, message];
    setMessages(updatedMessages);
    saveMessages(group.id, updatedMessages);

    setNewMessage("");
    setImagePreview(null);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Card className="flex flex-col h-[600px]">
      <CardHeader className="border-b">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <img
            src={group.avatar}
            alt={group.name}
            className="w-10 h-10 rounded-lg object-cover"
          />
          <div className="flex-1">
            <CardTitle className="text-base">{group.name}</CardTitle>
            <p className="text-xs text-muted-foreground">
              {group.memberCount} thành viên
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-sm text-muted-foreground">
              Chưa có tin nhắn nào. Hãy bắt đầu trò chuyện!
            </p>
          </div>
        ) : (
          messages.map((message) => {
            const isOwnMessage = message.userId === user?.id;
            return (
              <div
                key={message.id}
                className={`flex gap-2 ${isOwnMessage ? "flex-row-reverse" : ""}`}
              >
                <img
                  src={message.userAvatar}
                  alt={message.userName}
                  className="w-8 h-8 rounded-full object-cover shrink-0"
                />
                <div className={`flex flex-col ${isOwnMessage ? "items-end" : ""}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium">{message.userName}</span>
                    <span className="text-xs text-muted-foreground">
                      {format(new Date(message.createdAt), "HH:mm", { locale: vi })}
                    </span>
                  </div>
                  <div
                    className={`rounded-lg p-3 max-w-xs ${
                      isOwnMessage
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    {message.content && (
                      <p className="text-sm whitespace-pre-wrap break-words">
                        {message.content}
                      </p>
                    )}
                    {message.image && (
                      <img
                        src={message.image}
                        alt="Attachment"
                        className="mt-2 rounded-lg max-w-full"
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </CardContent>

      <div className="border-t p-4">
        {imagePreview && (
          <div className="mb-2 relative inline-block">
            <img
              src={imagePreview}
              alt="Preview"
              className="h-20 rounded-lg"
            />
            <button
              onClick={() => setImagePreview(null)}
              className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs"
            >
              ×
            </button>
          </div>
        )}
        <div className="flex gap-2">
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => imageInputRef.current?.click()}
          >
            <ImageIcon className="h-4 w-4" />
          </Button>
          <Input
            placeholder="Nhập tin nhắn..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!newMessage.trim() && !imagePreview}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}

