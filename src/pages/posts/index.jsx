import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";
import postImage from "../../assets/post.png";

const Posts = () => {
  const { data, error, loading } = useFetch("/posts");
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-3 gap-5 m-5 cursor-pointer">
      {data?.map((post) => (
        <div
          className="bg-gray-100 shadow rounded-2xl hover:bg-green-400"
          onClick={() => navigate(`/posts/${post.id}`)}
          key={post.id}
        >
          <div>
            <img className="mx-auto" loading="lazy" src={postImage} alt="" />
          </div>
          <div className="text-center text-3xl font-bold uppercase">
            {post.title}
          </div>
          <div className="text-center text-3xl mb-10"> {post.body}</div>
        </div>
      ))}
    </div>
  );
};

export default Posts;
