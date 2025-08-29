// import { useState } from "react";
// import { Camera } from "lucide-react";
import userImg from "../../assets/profile.png";
// import feedImg from "../../assets/feeduser.png";
// import officeImg from "../../assets/office.jpg";

import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import ProfileCard from "../../components/dashboard-components/ProfileCard";
import FeedPost from "../../components/dashboard-components/FeedPost";
import { useGetAllPostQuery } from "../../store/api/post/postApi";
import PostForm from "./posts/PostForm";
import type { IPost } from "../../types/post.type";

// Type definitions
export interface Author {
  name: string;
  avatar: string;
  timeAgo: string;
}

export interface Content {
  text: string;
  description: string;
  hashtags: string[];
  image: string;
  imageAlt: string;
}

export interface Engagement {
  likes: number;
  comments: number;
  shares: number;
}

export interface Post {
  id: number;
  author: Author;
  content: Content;
  engagement: Engagement;
}

export interface FeedPostProps {
  post: Post;
  commentText: string;
  setCommentText: (value: string) => void;
}

const DashboardCommunity = () => {
  const { data } = useGetAllPostQuery(null);

  const posts = data?.data;
  console.log({ posts });
  const navigate = useNavigate();

  return (
    <div className="text-white min-h-screen ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="flex items-center gap-2 mb-10 cursor-pointer"
          onClick={() => navigate(-1)}
        >
          <FaArrowLeft className="text-lg sm:text-base" />
          <p className="text-base sm:text-lg font-medium">Community Feed</p>
        </div>
        <div className="flex flex-col xl:flex-row gap-4 sm:gap-6 h-[calc(100vh-120px)] xl:h-[calc(100vh-140px)]">
          {/* Main Feed - Full width on small devices, 2/3 width on XL */}
          <div className="flex-1 overflow-y-auto scrollbar-thin pr-2">
            <div className="space-y-4 sm:space-y-6 pb-6">
              {/* User Header */}
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <img
                  src={userImg}
                  alt="Cody Fisher"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full"
                />
                <div className="flex flex-col sm:flex-row sm:items-center">
                  <span className="font-semibold text-sm sm:text-base">
                    Cody Fisher
                  </span>
                  <span className="text-teal-400 text-xs sm:text-sm sm:ml-2">
                    ( 3 credits remain )
                  </span>
                </div>
              </div>

              {/* Post Creation */}
              <PostForm />
              {/* Posts */}
              {posts?.map((post: IPost) => (
                <FeedPost key={post.id} post={post} />
              ))}
            </div>
          </div>

          {/* Profile Sidebar - Hidden on small devices, visible only on XL and above */}
          <div className="hidden xl:block w-80 flex-shrink-0 z-10">
            <div className="sticky top-4 space-y-4 sm:space-y-6">
              {/* Profile Card */}
              <ProfileCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCommunity;
