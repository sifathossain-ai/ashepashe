import React, { useState, useEffect } from "react";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { GoDotFill, GoShareAndroid } from "react-icons/go";
import { LuBookmark, LuBookmarkCheck } from "react-icons/lu";
import { PiDotsThreeBold, PiShareNetwork } from "react-icons/pi";
import { RiMessage3Line } from "react-icons/ri";
import {
  MdLocationOn,
  MdOutlineMapsHomeWork,
  MdVerified,
} from "react-icons/md";

// Import your images
import defaultProfile from "../../../assets/img/sifat-1.jpg";
import profileImg from "../../../assets/img/sifat-2.png";
import man1Img from "../../../assets/img/laptop-3.jpg";
import womanImg from "../../../assets/img/model-1.jpg";
import postImg from "../../../assets/img/father.png";

// Import fake data
import postsData from "../../../../public/postsData.json";
import { FiShare2 } from "react-icons/fi";
import { HiBookmark, HiDotsHorizontal } from "react-icons/hi";
import { HiMiniBookmark } from "react-icons/hi2";
import { BsThreeDots } from "react-icons/bs";

const PostCard = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load fake data (will be replaced with TanStack Query)
  useEffect(() => {
    const loadPosts = async () => {
      try {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 500));
        setPosts(postsData.posts);
      } catch (error) {
        console.error("Error loading posts:", error);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  // Function to get profile image based on filename
  const getProfileImage = (imageName) => {
    const images = {
      "sifat.jpg": defaultProfile,
      "profile.jpg": profileImg,
      "man1.jpg": man1Img,
      "woman.jpg": womanImg,
      img: postImg,
    };
    return images[imageName] || defaultProfile;
  };

  // Function to get post type badge color
  const getPostTypeBadge = (type) => {
    const types = {
      social: "bg-gray-100 text-gray-800 border border-gray-300",
      emergency: "bg-red-100 text-red-800 border border-red-300",
      alert: "bg-yellow-100 text-yellow-800 border border-yellow-300",
      event: "bg-green-100 text-green-800 border border-green-300",
    };
    return types[type] || types.social;
  };

  // Function to get post type label
  const getPostTypeLabel = (type) => {
    const labels = {
      social: "Social Post",
      emergency: "Emergency",
      alert: "Alert",
      event: "Event",
    };
    return labels[type] || labels.social;
  };

  // Handle like action
  const handleLike = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const newLiked = !post.engagement.liked;
          return {
            ...post,
            engagement: {
              ...post.engagement,
              liked: newLiked,
            },
            stats: {
              ...post.stats,
              likes: post.stats.likes + (newLiked ? 1 : -1),
            },
          };
        }
        return post;
      })
    );
  };

  // Handle save action
  const handleSave = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const newSaved = !post.engagement.saved;
          return {
            ...post,
            engagement: {
              ...post.engagement,
              saved: newSaved,
            },
            stats: {
              ...post.stats,
              saves: post.stats.saves + (newSaved ? 1 : -1),
            },
          };
        }
        return post;
      })
    );
  };

  // Format large numbers (123k, 1.2M, etc.)
  const formatNumber = (num) => {
    if (num >= 1000000) {
      return Math.floor(num / 1000000) + "M";
    } else if (num >= 1000) {
      return Math.floor(num / 1000) + "k";
    }
    return num.toString();
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center space-y-4">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="md:w-7/12 md:rounded-lg bg-white px-3 mx-auto py-4 my-2 animate-pulse"
          >
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                <div>
                  <div className="h-4 bg-gray-300 rounded w-20 mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
              <div className="w-6 h-6 bg-gray-300 rounded"></div>
            </div>
            <div className="mt-3 space-y-2">
              <div className="h-4 bg-gray-300 rounded w-full"></div>
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full">
      {posts.map((post) => (
        <div
          key={post.id}
          className={`md:rounded-xs py-3 bg-white px-2.5 mx-auto my-1.5 md:my-4 shadow shadow-gray-200 ${
            post.postType === "emergency"
              ? "border-l-red-500"
              : post.postType === "alert"
              ? "border-l-yellow-500"
              : post.postType === "event"
              ? "border-l-green-500"
              : "border-l-gray-300"
          }`}
        >
          {/* User Info */}
          <div>
            <div className="flex justify-between">
              {/* <img
                src={getProfileImage(post.user.profilePic)}
                alt={post.user.name}
                className="w-8 h-8 rounded-full object-cover"
              /> */}
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-[15px]">
                    {post.user.name}
                  </h3>
                  {post.user.isVerified && (
                    <MdVerified className="text-blue-500 text-sm" />
                  )}
                  <MdOutlineMapsHomeWork className="text-gray-400 text-sm" />
                  <span
                    className={`inline-flex ml-3 md:ml-4 items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${getPostTypeBadge(
                      post.postType
                    )}`}
                  >
                    {getPostTypeLabel(post.postType)}
                  </span>
                </div>
              </div>
              <div>
                <button className="text-gray-400 hover:text-gray-600">
                  <BsThreeDots className="w-4.5 h-4.5 md:w-5 md:h-5 md:mr-9 mr-8.5" />
                </button>
              </div>
            </div>
            <p className="text-[12px] py-0 text-start text-gray-600">
              {post.user.education}
            </p>
          </div>

          {/* Content and Media */}
          <div className="flex justify-between gap-2.5 pt-3">
            <div className="">
              {/* Post Content */}
              <p className="text-base text-start text-black leading-relaxed">
                {post.content}
              </p>

              {/* Media */}
              {post.media && (
                <div className="my-3">
                  <img
                    src={getProfileImage(post.media)}
                    alt="Post media"
                    className="w-full rounded-lg h-full object-container"
                  />
                </div>
              )}

              {/* Location */}
              <div className="pt-3 flex items-center gap-1">
                <MdLocationOn className="w-3.5 h-3.5 text-gray-500" />
                <p className="text-[12px] text-gray-500">{post.location}</p>
              </div>
            </div>

            {/* Engagement Stats */}

            {/* <div className="border-r border-gray-200"></div> */}
            <div className="border-l border-gray-200 pl-2.5 space-y-4.5 flex flex-col justify-end">
              {/* Like */}
              <button
                onClick={() => handleLike(post.id)}
                className="flex items-center gap-1 group"
              >
                {post.engagement.liked ? (
                  <AiFillHeart className="text-rose-500 group-hover:bg-rose-100 group-hover:border-2 border-rose-100 rounded-full w-5 h-5 md:w-6 md:h-6" />
                ) : (
                  <AiOutlineHeart className="text-gray-600 group-hover:bg-rose-100 rounded-full w-5 h-5 md:w-6 md:h-6 group-hover:border-2 border-rose-100 group-hover:text-rose-500" />
                )}
                <p className="text-[12px] group-hover:text-rose-500 text-gray-600">
                  {formatNumber(post.stats.likes)}
                </p>
              </button>

              {/* Comment */}
              <button className="flex items-center gap-1 group">
                <RiMessage3Line className="text-gray-600 group-hover:bg-blue-100 rounded-full w-5 h-5 md:w-6 md:h-6 group-hover:text-blue-500 group-hover:border-2 border-blue-100" />

                <p className="text-[12px] group-hover:text-blue-500 text-gray-600">
                  {formatNumber(post.stats.comments)}
                </p>
              </button>

              {/* Share */}
              <button className="flex items-center rounded-full gap-1 group">
                <PiShareNetwork className="text-gray-600 rounded-full group-hover:bg-green-100 w-5 h-5 md:w-6 md:h-6 group-hover:text-green-500 group-hover:border-2 border-green-100" />

                <p className="text-[12px] group-hover:text-green-500 text-gray-600">
                  {formatNumber(post.stats.shares)}
                </p>
              </button>

              {/* Save */}
              <button
                onClick={() => handleSave(post.id)}
                className="flex items-center gap-1 group"
              >
                {post.engagement.saved ? (
                  <HiMiniBookmark className="text-violet-500 group-hover:bg-violet-100 group-hover:border-2 border-violet-100 rounded-full w-5 h-5 md:w-6 md:h-6" />
                ) : (
                  <LuBookmark className="text-gray-600 w-5 h-5 md:w-6 md:h-6 group-hover:text-violet-500 group-hover:bg-violet-100 rounded-full group-hover:border-2 border-violet-100" />
                )}
                <p className="text-[12px] group-hover:text-violet-500 text-gray-600">
                  {formatNumber(post.stats.saves)}
                </p>
              </button>

              {/* Profile View */}
              <button
                className={`flex w-13.5 md:w-14.5 rounded-full items-center gap-1 group ${
                  post.user.profileStatus === "active"
                    ? "bg-green-100"
                    : "bg-gray-100"
                }`}
              >
                <img
                  src={getProfileImage(post.user.profilePic)}
                  alt="Profile"
                  className="w-7 h-7 rounded-full object-cover group-hover:ring-2 group-hover:ring-blue-400 transition-all"
                />
                <small className="text-[12px]">
                  {post.user.profileStatus === "active" ? (
                    <GoDotFill className="text-green-500 w-4 h-4 md:w-4.5 md:h-4.5" />
                  ) : (
                    <GoDotFill className="w-4 h-4 md:w-4.5 md:h-4.5  text-gray-400" />
                  )}
                </small>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PostCard;
