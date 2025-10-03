"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Send, Phone, Facebook } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { getFromStorage, setToStorage, STORAGE_KEYS } from "@/lib/storage";

interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  message: string;
  timestamp: string;
  isSystem?: boolean;
}

interface ChatThread {
  id: string;
  title: string;
  messages: ChatMessage[];
}

const AGENT_THREAD_ID = "agent-001";
const HOTLINE = "0876456888";
const FACEBOOK_URL = "https://facebook.com/vsttravel";
const ZALO_URL = "https://zalo.me/vsttravel";

export function AgentChatWidget() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) return;
    loadMessages();
  }, [user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadMessages = () => {
    if (!user) return;

    const threads: ChatThread[] = getFromStorage(STORAGE_KEYS.TICKETS, []);
    const agentThread = threads.find((t) => t.id === AGENT_THREAD_ID);
    
    if (agentThread) {
      setMessages(agentThread.messages);
    } else {
      // Create default thread with welcome message
      const welcomeMessage: ChatMessage = {
        id: Date.now().toString(),
        userId: "system",
        userName: "Hệ thống",
        message: "Xin chào! Tôi là nhân viên trực #001. Bạn cần hỗ trợ gì?",
        timestamp: new Date().toISOString(),
        isSystem: true,
      };
      
      const newThread: ChatThread = {
        id: AGENT_THREAD_ID,
        title: "Hệ thống – Nhân viên trực (#001)",
        messages: [welcomeMessage],
      };
      
      threads.push(newThread);
      setToStorage(STORAGE_KEYS.TICKETS, threads);
      setMessages([welcomeMessage]);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = () => {
    if (!user || !newMessage.trim()) return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.fullName || "User",
      message: newMessage.trim(),
      timestamp: new Date().toISOString(),
    };

    const threads: ChatThread[] = getFromStorage(STORAGE_KEYS.TICKETS, []);
    const threadIndex = threads.findIndex((t) => t.id === AGENT_THREAD_ID);

    if (threadIndex >= 0) {
      threads[threadIndex].messages.push(message);
    } else {
      threads.push({
        id: AGENT_THREAD_ID,
        title: "Hệ thống – Nhân viên trực (#001)",
        messages: [message],
      });
    }

    setToStorage(STORAGE_KEYS.TICKETS, threads);
    setMessages([...messages, message]);
    setNewMessage("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <MessageCircle className="h-5 w-5 text-primary" />
          Chat với nhân viên
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Contact Info */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              Nhân viên trực #001
            </Badge>
            <Badge variant="default" className="text-xs bg-green-500">
              Online
            </Badge>
          </div>

          <div className="flex flex-col gap-2">
            <a
              href={`tel:${HOTLINE}`}
              className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span className="font-medium">Hotline: {HOTLINE}</span>
            </a>

            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                className="flex-1"
                onClick={() => window.open(FACEBOOK_URL, "_blank")}
              >
                <Facebook className="h-4 w-4 mr-1" />
                Facebook
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="flex-1"
                onClick={() => window.open(ZALO_URL, "_blank")}
              >
                <MessageCircle className="h-4 w-4 mr-1" />
                Zalo
              </Button>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="border rounded-lg p-3 h-64 overflow-y-auto space-y-3 bg-muted/20">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.userId === user?.id ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-2 ${
                  msg.isSystem
                    ? "bg-blue-100 text-blue-900"
                    : msg.userId === user?.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                }`}
              >
                <p className="text-xs font-medium mb-1">
                  {msg.isSystem ? "🤖 " : ""}
                  {msg.userName}
                </p>
                <p className="text-sm">{msg.message}</p>
                <p className="text-xs opacity-70 mt-1">
                  {new Date(msg.timestamp).toLocaleTimeString("vi-VN", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Nhập tin nhắn..."
            disabled={!user}
          />
          <Button onClick={handleSendMessage} disabled={!user || !newMessage.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Helper function to send system message (can be called from other components)
export function sendSystemMessageToAgent(message: string) {
  const threads: ChatThread[] = getFromStorage(STORAGE_KEYS.TICKETS, []);
  const threadIndex = threads.findIndex((t) => t.id === AGENT_THREAD_ID);

  const systemMessage: ChatMessage = {
    id: Date.now().toString(),
    userId: "system",
    userName: "Hệ thống",
    message,
    timestamp: new Date().toISOString(),
    isSystem: true,
  };

  if (threadIndex >= 0) {
    threads[threadIndex].messages.push(systemMessage);
  } else {
    threads.push({
      id: AGENT_THREAD_ID,
      title: "Hệ thống – Nhân viên trực (#001)",
      messages: [systemMessage],
    });
  }

  setToStorage(STORAGE_KEYS.TICKETS, threads);
}

