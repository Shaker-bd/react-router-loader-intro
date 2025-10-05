import React from "react";

const Album = ({ post }) => {
  console.log(post);
  return (
    <div className="border-2 border-gray-500 shadow-2xl rounded-3xl p-4 my-5">
      <h3 className="font-bold text-center">Title: {post.title}</h3>
      <p>Message:{post.body}</p>
    </div>
  );
};

export default Album;
