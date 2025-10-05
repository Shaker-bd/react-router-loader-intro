import React from "react";
import { useLoaderData } from "react-router";
import Album from "../Album/Album";

const AboutUs = () => {
  const posts = useLoaderData();

  return (
    <div>
      {posts.map((post) => (
        <Album key={post.id} post={post}></Album>
      ))}
    </div>
  );
};

export default AboutUs;
