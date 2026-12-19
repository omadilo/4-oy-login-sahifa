import React from "react";
import CreatePost from "../admin/CreatePost";
import Dashboard from "../admin/Dashboard";
import PostCard from "../../Components/PostCard";
function Home() {
  return (
    <div>
      <CreatePost />
      <Dashboard />
      <PostCard />
    </div>
  );
}

export default Home;
