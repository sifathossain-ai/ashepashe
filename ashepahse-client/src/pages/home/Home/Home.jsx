import React from "react";
import Posts from "../Posts/Posts";
import PostCard from "../PostCard/PostCard";

const Home = () => {
  return (
    <div className="mt-13 md:mt-20 flex flex-col justify-center items-center">
      <Posts />
      <PostCard />
    </div>
  );
};

export default Home;
