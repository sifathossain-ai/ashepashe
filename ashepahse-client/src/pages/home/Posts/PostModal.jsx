import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoClose, IoAdd } from "react-icons/io5";
import { FaRegSmile } from "react-icons/fa";
import { LuFileImage, LuVideo } from "react-icons/lu";
import { GrLocation } from "react-icons/gr";
import axios from "axios";
import useAuth from "../../../hooks/useAuth/useAuth";

const PostModal = ({ isOpen, onClose, onPostCreated }) => {
  const modalRef = useRef();
  const textareaRef = useRef();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();
  // console.log(user);

  // Form state
  const [formData, setFormData] = useState({
    content: "",
    postType: "social",
    media: [], // Now an array for multiple files
    feeling: "",
    location: "",
    fixedLocation: "",
    liveLocation: "",
  });

  // Post type configurations
  const postTypes = [
    {
      value: "social",
      label: "Social Post",
      icon: "💬",
      color: "text-gray-600",
      badgeColor: "bg-gray-200 text-black",
    },
    {
      value: "emergency",
      label: "Emergency",
      icon: "🆘",
      color: "text-red-600",
      badgeColor: "bg-red-100 text-red-800",
    },
    {
      value: "alert",
      label: "Alert",
      icon: "⚠️",
      color: "text-yellow-600",
      badgeColor: "bg-yellow-100 text-yellow-800",
    },
    {
      value: "event",
      label: "Event",
      icon: "🎉",
      color: "text-green-600",
      badgeColor: "bg-green-100 text-green-800",
    },
  ];

  // Detect screen size
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close modal on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        handleClose();
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Auto-focus textarea when modal opens
  useEffect(() => {
    if (isOpen && textareaRef.current) {
      setTimeout(() => {
        textareaRef.current?.focus();
      }, 300);
    }
  }, [isOpen]);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setFormData({
          content: "",
          postType: "social",
          media: [],
          feeling: "",
          location: "",
          fixedLocation: "",
          liveLocation: "",
        });
        setIsSubmitting(false);
      }, 300);
    }
  }, [isOpen]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleMediaChange = (event) => {
    const files = Array.from(event.target.files);

    // Check if we're trying to add videos
    const hasVideo = files.some((file) => file.type.startsWith("video/"));
    const hasExistingVideo = formData.media.some((file) =>
      file.type.startsWith("video/")
    );

    if (
      (hasVideo && formData.media.length > 0) ||
      (hasExistingVideo && files.length > 0)
    ) {
      alert(
        "You can only post one video OR multiple images, not both together"
      );
      return;
    }

    // If adding video, only allow one
    if (hasVideo && files.length > 1) {
      alert("You can only post one video at a time");
      return;
    }

    // Check total media count (max 10 for images)
    if (!hasVideo && formData.media.length + files.length > 10) {
      alert("You can only post up to 10 images");
      return;
    }

    // Validate file types and sizes
    const validTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "video/mp4",
      "video/quicktime",
    ];
    const maxSize = 50 * 1024 * 1024; // 50MB

    const validFiles = files.filter((file) => {
      if (!validTypes.includes(file.type)) {
        alert(`Invalid file type: ${file.name}`);
        return false;
      }
      if (file.size > maxSize) {
        alert(`File too large: ${file.name} (max 50MB)`);
        return false;
      }
      return true;
    });

    if (validFiles.length > 0) {
      setFormData((prev) => ({
        ...prev,
        media: [...prev.media, ...validFiles],
      }));
    }
  };

  const removeMedia = (index) => {
    setFormData((prev) => ({
      ...prev,
      media: prev.media.filter((_, i) => i !== index),
    }));
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
    }
  };

  const handleSubmit = async (formData) => {
    formData.preventDefault();
    if (!formData.content?.trim() && formData.media?.length === 0) {
      alert("Please enter some content or add media");
      return;
    }

    const postData = new FormData();

    const postFields = {
      content: formData.content || "",
      postType: formData.postType || "social",
      feeling: formData.feeling || "",
      location: formData.location || "",
      fixedLocation: "Patuakhali",
      liveLocation: "Dhaka",
    };

    Object.entries(postFields).forEach(([key, value]) => {
      postData.append(key, value);
    });

    if (formData.media?.length > 0) {
      formData.media.forEach((file) => {
        postData.append("media", file);
      });
    }

    console.log(postData);
  };

  // Mock function to get user location
  const getUserLocation = async () => {
    return {
      fixed: "Patuakhali",
      live: "Dhaka",
    };
  };

  const getCurrentPostType = () =>
    postTypes.find((type) => type.value === formData.postType);

  const renderMediaPreview = () => {
    if (formData.media.length === 0) return null;

    const isVideo = formData.media[0]?.type.startsWith("video/");

    return (
      <div
        className={`mt-4 ${
          formData.media.length > 1 ? "flex flex-wrap gap-2" : ""
        }`}
      >
        {formData.media.map((file, index) => (
          <div key={index} className="relative">
            {isVideo ? (
              <video
                src={URL.createObjectURL(file)}
                controls
                className="w-full h-full rounded-lg object-container"
              />
            ) : (
              <img
                src={URL.createObjectURL(file)}
                alt={`Preview ${index + 1}`}
                className="w-24 h-24 rounded-lg object-cover"
              />
            )}
            <button
              type="button"
              onClick={() => removeMedia(index)}
              className="absolute top-2 left-2 bg-black/70 text-white rounded-full p-1 hover:bg-black/90"
            >
              <IoClose className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 flex md:items-center justify-center bg-black/50 z-50"
        >
          {isMobile ? (
            <motion.div
              ref={modalRef}
              initial={{ y: "100%" }}
              animate={{ y: 50 }}
              exit={{ y: "100%" }}
              transition={{ damping: 30, stiffness: 400 }}
              className="bg-white w-full h-full rounded-t-2xl shadow-lg flex flex-col relative"
            >
              <form onSubmit={handleSubmit} className="flex flex-col h-full">
                {/* Header with Close and Post Button */}
                <div className="flex justify-between items-center p-4 border-b border-gray-200">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="text-gray-400 hover:text-gray-700 p-2"
                    disabled={isSubmitting}
                  >
                    <IoClose className="w-6 h-6" />
                  </button>

                  <h2 className="text-lg font-semibold">Create Post</h2>

                  <button
                    type="submit"
                    disabled={
                      (!formData.content.trim() &&
                        formData.media.length === 0) ||
                      isSubmitting
                    }
                    className={`px-4 py-1 rounded-full font-semibold text-base transition-colors ${
                      (formData.content.trim() || formData.media.length > 0) &&
                      !isSubmitting
                        ? getCurrentPostType()?.value === "emergency"
                          ? "bg-red-600 text-white hover:bg-red-700"
                          : getCurrentPostType()?.value === "alert"
                          ? "bg-yellow-600 text-white hover:bg-yellow-700"
                          : getCurrentPostType()?.value === "event"
                          ? "bg-green-600 text-white hover:bg-green-700"
                          : "bg-black text-white hover:bg-gray-800"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    {isSubmitting ? "Posting..." : "Post"}
                  </button>
                </div>

                {/* Post Type Selector */}
                <div className="px-3 py-3 border-b border-gray-100">
                  <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                    {" "}
                    {/* Added scrollbar-hide class */}
                    {postTypes.map((type) => (
                      <button
                        key={type.value}
                        type="button"
                        onClick={() =>
                          handleInputChange("postType", type.value)
                        }
                        className={`flex items-center gap-2 px-2 py-1 rounded-full text-[12px] font-medium whitespace-nowrap transition-colors shrink-0 ${
                          formData.postType === type.value
                            ? type.badgeColor
                            : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                        }`}
                      >
                        <span>{type.icon}</span>
                        <span>{type.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* User Info */}
                <div className="px-3 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-linear-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                      S
                    </div>
                    <div>
                      <span className="font-semibold">
                        {user?.displayName ||
                          user?.email?.split("@")[0].replace(/[0-9]/g, "")}
                      </span>
                      <span className="text-gray-400 text-sm font-medium ml-2">
                        | {getCurrentPostType()?.label}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 overflow-y-auto px-3">
                  <textarea
                    ref={textareaRef}
                    rows="3"
                    value={formData.content}
                    onChange={(e) =>
                      handleInputChange("content", e.target.value)
                    }
                    placeholder="What's new?"
                    className="w-full h-24 min-h-28 resize-none bg-transparent outline-none focus:outline-none border-none text-black placeholder-gray-400 text-base"
                    disabled={isSubmitting}
                  />

                  {/* Media Preview */}
                  {renderMediaPreview()}
                </div>

                {/* Footer - Fixed at bottom (Threads style) */}
                <div className="border-t border-gray-200 px-4 py-4 bg-white">
                  <div className="flex items-center gap-4">
                    {/* Media Upload */}
                    <label className="cursor-pointer rounded-full hover:bg-gray-100 transition-colors">
                      <LuFileImage className="w-5 h-5 text-gray-600" />
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*,video/*"
                        onChange={handleMediaChange}
                        disabled={isSubmitting}
                        multiple
                      />
                    </label>

                    {/* Feeling */}
                    <button
                      type="button"
                      className=" rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <FaRegSmile className="w-5 h-5 text-gray-600" />
                    </button>

                    {/* Location */}
                    <button
                      type="button"
                      className="rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <GrLocation className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>

                  {/* Privacy Info */}
                  <div className="mb-10 mt-2 text-center">
                    <span className="text-gray-500 text-[12px]">
                      Anyone can reply & quote
                    </span>
                  </div>
                </div>
              </form>
            </motion.div>
          ) : (
            // 💻 Desktop/Tablet View - Centered Modal
            <motion.div
              ref={modalRef}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full md:w-1/2 lg:w-2/5 h-auto max-h-[80vh] rounded-2xl shadow-lg flex flex-col relative"
            >
              <form onSubmit={handleSubmit} className="flex flex-col h-full">
                {/* Header with Close and Post Button */}
                <div className="flex justify-between items-center p-6 border-b border-gray-200">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100"
                    disabled={isSubmitting}
                  >
                    <IoClose className="w-6 h-6" />
                  </button>

                  <h2 className="text-xl font-semibold">Create Post</h2>

                  <button
                    type="submit"
                    disabled={
                      (!formData.content.trim() &&
                        formData.media.length === 0) ||
                      isSubmitting
                    }
                    className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                      (formData.content.trim() || formData.media.length > 0) &&
                      !isSubmitting
                        ? getCurrentPostType()?.value === "emergency"
                          ? "bg-red-600 text-white hover:bg-red-700"
                          : getCurrentPostType()?.value === "alert"
                          ? "bg-yellow-600 text-white hover:bg-yellow-700"
                          : getCurrentPostType()?.value === "event"
                          ? "bg-green-600 text-white hover:bg-green-700"
                          : "bg-black text-white hover:bg-gray-800"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    {isSubmitting ? "Posting..." : "Post"}
                  </button>
                </div>

                {/* Post Type Selector */}
                <div className="px-4 py-4 border-b border-gray-100">
                  <div className="flex justify-evenly text-sm flex-wrap">
                    {postTypes.map((type) => (
                      <button
                        key={type.value}
                        type="button"
                        onClick={() =>
                          handleInputChange("postType", type.value)
                        }
                        className={`flex items-center gap-2 px-2 py-1 rounded-full font-normal transition-colors ${
                          formData.postType === type.value
                            ? type.badgeColor
                            : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                        }`}
                      >
                        <span>{type.icon}</span>
                        <span>{type.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* User Info */}
                <div className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-linear-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-base">
                      S
                    </div>
                    <div>
                      <span className="font-semibold text-base">
                        {user?.displayName ||
                          user?.email?.split("@")[0].replace(/[0-9]/g, "")}{" "}
                      </span>
                      <span className="text-gray-500 font-medium text-base">
                        | {getCurrentPostType()?.label}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto px-3">
                  <textarea
                    ref={textareaRef}
                    rows="3"
                    value={formData.content}
                    onChange={(e) =>
                      handleInputChange("content", e.target.value)
                    }
                    placeholder="What's new?"
                    className="w-full h-24 min-h-28 resize-none bg-transparent outline-none focus:outline-none border-none text-black placeholder-gray-400 text-base"
                    disabled={isSubmitting}
                  />

                  {/* Media Preview */}
                  {renderMediaPreview()}
                </div>

                {/* Footer - Fixed at bottom */}
                <div className="border-t border-gray-200 px-4 py-2">
                  <div className="flex items-center gap-4">
                    <label className="cursor-pointer p-2 rounded-full hover:bg-gray-100 transition-colors">
                      <LuFileImage className="w-5 h-5 text-gray-600" />
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*,video/*"
                        onChange={handleMediaChange}
                        disabled={isSubmitting}
                        multiple
                      />
                    </label>

                    <button
                      type="button"
                      className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <FaRegSmile className="w-5 h-5 text-gray-600" />
                    </button>

                    <button
                      type="button"
                      className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <GrLocation className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>

                  <div className="mb-2 text-center">
                    <span className="text-gray-500 text-[12px]">
                      Anyone can reply & quote
                    </span>
                  </div>
                </div>
              </form>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PostModal;
