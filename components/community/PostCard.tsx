"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Heart, MessageCircle, Share2, Send, Play } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { Lightbox } from "@/components/common/Lightbox";
import { formatDuration } from "@/lib/media-utils";
import type { Post, Comment } from "@/lib/types";

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
  onComment: (postId: string, comment: Comment) => void;
  onUserClick: (userId: string, userName: string, userAvatar: string) => void;
}

export function PostCard({ post, onLike, onComment, onUserClick }: PostCardProps) {
  const { user } = useAuth();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [commentText, setCommentText] = useState("");
  const [showComments, setShowComments] = useState(false);

  const isLiked = user ? post.likedBy.includes(user.id) : false;

  const handleLike = () => {
    if (!user) {
      alert("Vui lòng đăng nhập để thích bài viết");
      return;
    }
    onLike(post.id);
  };

  const handleComment = (e: React.FormEvent) => {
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

    onComment(post.id, newComment);
    setCommentText("");
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            {/* User Info */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => onUserClick(post.userId, post.userName, post.userAvatar)}
                className="flex items-center gap-3 hover:opacity-80 transition-opacity"
              >
                <img
                  src={post.userAvatar || `https://ui-avatars.com/api/?name=${post.userName}&background=random`}
                  alt={post.userName}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="text-left">
                  <p className="font-semibold">{post.userName}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(post.createdAt).toLocaleString("vi-VN")}
                  </p>
                </div>
              </button>
              {post.type && post.type !== "text" && (
                <Badge variant="secondary" className="ml-auto">
                  {post.type === "image" ? "Ảnh" : post.type === "video" ? "Video" : "Voucher"}
                </Badge>
              )}
            </div>

            {/* Content */}
            <p className="whitespace-pre-wrap">{post.content}</p>

            {/* Hashtags */}
            {post.hashtags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {post.hashtags.map((tag, idx) => (
                  <Badge key={idx} variant="outline" className="text-primary">
                    #{tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* Images Grid with Aspect Ratios */}
            {post.images && post.images.length > 0 && (
              <div
                className={`grid gap-2 ${
                  post.images.length === 1
                    ? "grid-cols-1 max-w-md mx-auto"
                    : post.images.length === 2
                    ? "grid-cols-2"
                    : "grid-cols-2"
                }`}
              >
                {post.images.slice(0, 4).map((image, idx) => (
                  <button
                    key={idx}
                    onClick={() => openLightbox(idx)}
                    className={`relative group cursor-pointer overflow-hidden rounded-lg ${
                      post.images.length === 1
                        ? "aspect-[4/5]"
                        : post.images.length === 2
                        ? "aspect-square"
                        : "aspect-square"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Post image ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                    {post.images.length > 4 && idx === 3 && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-2xl font-bold">
                        +{post.images.length - 4}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Video */}
            {post.video && (
              <div className="relative">
                <video src={post.video} controls className="w-full max-h-96 rounded-lg" />
                {post.videoDuration && post.videoDuration > 0 && (
                  <Badge variant="secondary" className="absolute bottom-2 right-2">
                    <Play className="h-3 w-3 mr-1" />
                    {formatDuration(post.videoDuration)}
                  </Badge>
                )}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-4 pt-2 border-t">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLike}
                className={isLiked ? "text-red-500" : ""}
              >
                <Heart className={`h-4 w-4 mr-2 ${isLiked ? "fill-current" : ""}`} />
                {post.likes}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowComments(!showComments)}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                {post.comments.length}
              </Button>

              <Button variant="ghost" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Chia sẻ
              </Button>
            </div>

            {/* Comments Section */}
            {showComments && (
              <div className="space-y-3 pt-3 border-t">
                {/* Comments List */}
                {post.comments.length > 0 && (
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {post.comments.map((comment) => (
                      <div key={comment.id} className="flex gap-2">
                        <img
                          src={comment.userAvatar}
                          alt={comment.userName}
                          className="w-8 h-8 rounded-full flex-shrink-0 object-cover"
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
                {user ? (
                  <form onSubmit={handleComment} className="flex gap-2">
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
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-2">
                    Đăng nhập để bình luận
                  </p>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Lightbox */}
      {post.images && post.images.length > 0 && (
        <Lightbox
          images={post.images}
          initialIndex={lightboxIndex}
          open={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}

