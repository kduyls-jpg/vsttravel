"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TrendingUp, Pin, Clock, Search, Users } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import type { Post, CommunityGroup, Comment } from "@/lib/types";
import { useAuth } from "@/lib/auth-store";
import { getFromStorage, setToStorage, STORAGE_KEYS } from "@/lib/storage";
import { TourFilters, type TourFilterData } from "@/components/tour/TourFilters";
import { TourModal } from "@/components/tour/TourModal";
import { PostComposer } from "@/components/community/PostComposer";
import { PostCard } from "@/components/community/PostCard";
import { CommunityGroups } from "@/components/community/CommunityGroups";
import { GroupChat } from "@/components/community/GroupChat";
import { UserProfileDialog } from "@/components/community/UserProfileDialog";
import { AppHeader } from "@/components/layout/AppHeader";
import { TourSuggestBars } from "@/components/tour/TourSuggestBars";
import { AgentChatWidget } from "@/components/community/AgentChatWidget";
import { AnnouncementModal } from "@/components/common/AnnouncementModal";
import { createDemoAnnouncements } from "@/lib/announcements";

// Mock data
const hotTours = [
  {
    slug: "nam-ninh-3n2d",
    title: "Nam Ninh 3N2Đ",
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=400&h=300&fit=crop",
    cover: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&h=600&fit=crop",
    price: 3500000,
    participants: 156,
  },
  {
    slug: "ha-long-2n1d",
    title: "Hạ Long 2N1Đ",
    image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=400&h=300&fit=crop",
    cover: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&h=600&fit=crop",
    price: 2500000,
    participants: 234,
  },
  {
    slug: "quoc-te-paris-5n4d",
    title: "Paris Lãng Mạn 5N4Đ",
    image: "https://source.unsplash.com/400x300/?paris,eiffel",
    cover: "https://source.unsplash.com/800x600/?paris,eiffel",
    price: 45000000,
    participants: 156,
  },
  {
    slug: "noi-dia-da-nang-3n2d",
    title: "Đà Nẵng - Hội An 3N2Đ",
    image: "https://source.unsplash.com/400x300/?danang,beach",
    cover: "https://source.unsplash.com/800x600/?danang,beach",
    price: 4500000,
    participants: 234,
  },
];

const mockPosts: Post[] = [
  {
    id: "1",
    type: "image",
    userId: "1",
    userName: "Nguyễn Văn A",
    userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    content: "Vừa đi tour Nam Ninh về, cảnh đẹp quá! #NamNinh #DuLịch",
    hashtags: ["NamNinh", "DuLịch"],
    images: [
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1528127269322-539801943592?w=600&h=400&fit=crop",
    ],
    likes: 24,
    likedBy: [],
    comments: [],
    createdAt: new Date(),
  },
];

const defaultGroups: CommunityGroup[] = [
  {
    id: "1",
    name: "Du lịch Việt Nam",
    description: "Nhóm chia sẻ kinh nghiệm du lịch trong nước",
    avatar: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=100&h=100&fit=crop",
    memberCount: 1250,
    members: ["1"],
    createdBy: "1",
    createdAt: new Date(),
  },
  {
    id: "2",
    name: "Du lịch Châu Á",
    description: "Khám phá các điểm đến châu Á",
    avatar: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=100&h=100&fit=crop",
    memberCount: 890,
    members: ["1"],
    createdBy: "1",
    createdAt: new Date(),
  },
  {
    id: "3",
    name: "Phượt thủ Việt",
    description: "Cộng đồng phượt thủ Việt Nam",
    avatar: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=100&h=100&fit=crop",
    memberCount: 2100,
    members: ["1"],
    createdBy: "1",
    createdAt: new Date(),
  },
];

export default function AppPage() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const postRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Load posts from localStorage or use default
  const [posts, setPosts] = useState<Post[]>(() =>
    getFromStorage<Post[]>(STORAGE_KEYS.POSTS, mockPosts)
  );

  const [filteredTours, setFilteredTours] = useState(hotTours);

  // Load groups from localStorage or use default
  const [groups, setGroups] = useState<CommunityGroup[]>(() =>
    getFromStorage<CommunityGroup[]>(STORAGE_KEYS.GROUPS, defaultGroups)
  );

  const [selectedGroup, setSelectedGroup] = useState<CommunityGroup | null>(null);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [tourModalOpen, setTourModalOpen] = useState(false);
  const [selectedTour, setSelectedTour] = useState<any>(null);
  const [pinnedTours, setPinnedTours] = useState<any[]>([]);
  const [groupSearchQuery, setGroupSearchQuery] = useState("");
  const [highlightedPostId, setHighlightedPostId] = useState<string | null>(null);

  // Initialize demo announcements
  useEffect(() => {
    createDemoAnnouncements();
  }, []);

  // Handle highlight parameter from URL
  useEffect(() => {
    const highlightId = searchParams?.get("highlight");
    if (highlightId) {
      setHighlightedPostId(highlightId);

      // Scroll to highlighted post after a short delay
      setTimeout(() => {
        const element = postRefs.current[highlightId];
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });

          // Flash highlight effect
          element.classList.add("ring-4", "ring-primary", "ring-opacity-50");
          setTimeout(() => {
            element.classList.remove("ring-4", "ring-primary", "ring-opacity-50");
            setHighlightedPostId(null);
          }, 3000);
        }
      }, 500);
    }
  }, [searchParams]);

  // Sync posts to localStorage whenever it changes
  useEffect(() => {
    setToStorage(STORAGE_KEYS.POSTS, posts);
  }, [posts]);

  // Sync groups to localStorage whenever it changes
  useEffect(() => {
    setToStorage(STORAGE_KEYS.GROUPS, groups);
  }, [groups]);

  const handlePostCreated = (post: Post) => {
    setPosts([post, ...posts]);
  };

  const handleLike = (postId: string) => {
    if (!user) return;

    setPosts(posts.map(post => {
      if (post.id === postId) {
        const isLiked = post.likedBy.includes(user.id);
        return {
          ...post,
          likes: isLiked ? post.likes - 1 : post.likes + 1,
          likedBy: isLiked
            ? post.likedBy.filter(id => id !== user.id)
            : [...post.likedBy, user.id],
        };
      }
      return post;
    }));
  };

  const handleComment = (postId: string, comment: Comment) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, comment],
        };
      }
      return post;
    }));
  };

  const handleUserClick = (userId: string, userName: string, userAvatar: string) => {
    setSelectedUser({ id: userId, username: userName, avatar: userAvatar });
    setProfileDialogOpen(true);
  };

  const handleFilterChange = (filters: TourFilterData) => {
    let filtered = [...hotTours];

    // Filter by name
    if (filters.name) {
      filtered = filtered.filter((tour) =>
        tour.title.toLowerCase().includes(filters.name.toLowerCase())
      );
    }

    // Filter by duration
    if (filters.duration !== "all") {
      const durationNum = parseInt(filters.duration);
      filtered = filtered.filter((tour) => {
        const tourDuration = parseInt(tour.title.match(/\d+/)?.[0] || "0");
        return tourDuration === durationNum;
      });
    }

    // Filter by price
    if (filters.minPrice) {
      filtered = filtered.filter((tour) => tour.price >= parseInt(filters.minPrice));
    }
    if (filters.maxPrice) {
      filtered = filtered.filter((tour) => tour.price <= parseInt(filters.maxPrice));
    }

    setFilteredTours(filtered);
  };

  const handleShowUpcoming = () => {
    // Sort tours by upcoming departure dates (mock: assume tours with lower price are more recent)
    const sorted = [...hotTours].sort((a, b) => a.price - b.price);
    setFilteredTours(sorted);
  };

  const handleTourClick = (tour: any) => {
    setSelectedTour(tour);
    setTourModalOpen(true);
  };

  const handlePinTour = (tour: any) => {
    const isPinned = pinnedTours.some((t) => t.slug === tour.slug);
    if (isPinned) {
      setPinnedTours(pinnedTours.filter((t) => t.slug !== tour.slug));
    } else {
      setPinnedTours([...pinnedTours, tour]);
    }
  };

  const filteredGroups = groups.filter((group) =>
    group.name.toLowerCase().includes(groupSearchQuery.toLowerCase())
  );

  return (
    <>
      <AppHeader />
      <AnnouncementModal />
      <div className="container py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Tour Suggest Bars & Tour Hot */}
          <div className="lg:col-span-3 space-y-6">
            {/* Tour Suggest Bars - Replace Filters */}
            <TourSuggestBars onTourSelect={(tour) => handleTourClick(tour)} />

          {/* Tour gần nhất Button */}
          <Button
            onClick={handleShowUpcoming}
            variant="secondary"
            className="w-full"
          >
            <Clock className="mr-2 h-4 w-4" />
            Tour gần nhất
          </Button>

          {/* Hot Tours */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="h-5 w-5 text-primary" />
                Tour Hot
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {filteredTours.map((tour) => (
                <div key={tour.slug} className="group">
                  <div onClick={() => handleTourClick(tour)} className="cursor-pointer">
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-2">
                      <img
                        src={tour.cover || tour.image}
                        alt={tour.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-2 left-2 right-2">
                        <h3 className="text-white font-semibold text-sm">{tour.title}</h3>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-primary">{formatCurrency(tour.price)}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">{tour.participants} người</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePinTour(tour);
                        }}
                      >
                        <Pin
                          className={`h-4 w-4 ${
                            pinnedTours.some((t) => t.slug === tour.slug)
                              ? "fill-primary text-primary"
                              : ""
                          }`}
                        />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Center - Community Feed */}
        <div className="lg:col-span-6 space-y-6">
          {/* Post Composer */}
          <PostComposer onPostCreated={handlePostCreated} />

          {/* Posts */}
          {posts.map((post) => (
            <div
              key={post.id}
              ref={(el) => {
                postRefs.current[post.id] = el;
              }}
              className="transition-all duration-300"
            >
              <PostCard
                post={post}
                onLike={handleLike}
                onComment={handleComment}
                onUserClick={handleUserClick}
              />
            </div>
          ))}
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-3 space-y-6">
          {selectedGroup ? (
            <GroupChat group={selectedGroup} onBack={() => setSelectedGroup(null)} />
          ) : (
            <>
              {/* Pinned Tours */}
              {pinnedTours.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Pin className="h-5 w-5 text-primary" />
                      Tour đã ghim
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {pinnedTours.map((tour) => (
                      <div
                        key={tour.slug}
                        onClick={() => handleTourClick(tour)}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                      >
                        <img
                          src={tour.image}
                          alt={tour.title}
                          className="w-12 h-12 rounded object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm truncate">{tour.title}</p>
                          <p className="text-xs text-primary">{formatCurrency(tour.price)}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 shrink-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePinTour(tour);
                          }}
                        >
                          <Pin className="h-4 w-4 fill-primary text-primary" />
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Agent Chat Widget */}
              <AgentChatWidget />

              {/* Community Groups with Search */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Users className="h-5 w-5 text-primary" />
                    Nhóm cộng đồng
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Search Input */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Tìm kiếm nhóm..."
                      value={groupSearchQuery}
                      onChange={(e) => setGroupSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  {/* Groups List */}
                  <div className="space-y-2">
                    {filteredGroups.map((group) => (
                      <div
                        key={group.id}
                        onClick={() => setSelectedGroup(group)}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                      >
                        <img
                          src={group.avatar}
                          alt={group.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm truncate">{group.name}</p>
                          <p className="text-xs text-muted-foreground">{group.memberCount} thành viên</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>

      {/* User Profile Dialog */}
      {selectedUser && (
        <UserProfileDialog
          open={profileDialogOpen}
          onOpenChange={setProfileDialogOpen}
          user={selectedUser}
        />
      )}

      {/* Tour Modal */}
      {selectedTour && (
        <TourModal
          open={tourModalOpen}
          onOpenChange={setTourModalOpen}
          tour={selectedTour}
        />
      )}
      </div>
    </>
  );
}

