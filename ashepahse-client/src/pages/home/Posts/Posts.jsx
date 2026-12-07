import React from "react";
import { LuFileImage } from "react-icons/lu";
import { TbImageInPicture } from "react-icons/tb";
import useAuth from "../../../hooks/useAuth/useAuth";
import { useNavigate } from "react-router-dom";
import PostModal from "./PostModal";
import usePostModal from "../../../hooks/usePostModal/usePostModal";
import sifat from "../../../assets/img/sifat-1.jpg";

const Posts = () => {
  const { isOpen, openModal, closeModal } = usePostModal();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handlePostClick = () => {
    if (user) {
      openModal();
    } else {
      navigate("/auth");
    }
  };

  return (
    <>
      {/* Post Input Section */}
      <div
        onClick={handlePostClick}
        className="pl-3 pr-2.5 py-4 w-full bg-white shadow md:rounded-xs shadow-gray-200 cursor-pointer"
      >
        <div className="flex justify-between md:gap-4 gap-3 items-center">
          <div
            onClick={handlePostClick}
            className="flex bg-[#f1fbfd] rounded-full items-center flex-1 gap-2"
          >
            <img
              src={user?.photoURL || sifat}
              className="w-10 h-10 rounded-full object-cover"
              alt="profile"
            />
            <p className="text-base font-medium text-gray-500">What's Next?</p>
          </div>

          <button
            onClick={handlePostClick}
            className="p-2 hover:bg-gray-200 rounded-full text-gray-500 hover:text-black transition-colors"
          >
            <TbImageInPicture className="w-6 h-6" />
          </button>

          <button
            onClick={handlePostClick}
            className="btn shadow-none rounded-full btn-neutral px-6 hover:bg-gray-800 transition-colors"
          >
            Post
          </button>
        </div>
      </div>

      {/* Global Reusable Modal */}
      <PostModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
};

export default Posts;
