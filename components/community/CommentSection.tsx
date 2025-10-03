"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth-store";
import type { Comment } from "@/lib/types";

interface CommentSectionProps {
  postId: string;
  comments: Comment[];
  onAddComment: (postId: string, comment: Comment) => void;
}

export function CommentSection({ postId, comments, onAddComment }: CommentSectionProps) {
  const { user } = useAuth();
  const [commentText, setCommentText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !user) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.username,
      userAvatar: user.avatar || `https://ui-avatars.com/api/?name=${user.username}&background=random`,
      content: commentText,
      createdAt: new Date(),
    };

    onAddComment(postId, newComment);
    setCommentText("");
  };

  return (
    <div className="space-y-3">
      {/* Comments List */}
      {comments.length > 0 && (
        <div className="space-y-3 max-h-60 overflow-y-auto">
          {comments.map((comment) => (
            <div key={comment.id} className="flex gap-2">
              <img
                src={comment.userAvatar}
                alt={comment.userName}
                className="w-8 h-8 rounded-full flex-shrink-0"
              />
              <div className="flex-1 bg-muted rounded-lg p-2">
                <p className="text-sm font-semibold">{comment.userName}</p>
                <p className="text-sm">{comment.content}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(comment.createdAt).toLocaleString("vi-VN")}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Comment Input */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          placeholder="Viết bình luận..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" size="icon" disabled={!commentText.trim()}>
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}

