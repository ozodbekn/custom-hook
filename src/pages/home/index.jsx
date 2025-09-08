import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";
import userImage from "../../assets/user.png";

const Home = () => {
  const { data, error, loading } = useFetch("/users");
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-3 gap-5 m-5 cursor-pointer">
      {data?.map((user) => (
        <div
          className="bg-gray-100 shadow rounded-2xl hover:bg-green-400"
          onClick={() => navigate(`users/${user.id}`)}
          key={user.id}
        >
          <div>
            <img className="mx-auto" loading="lazy" src={userImage} alt="" />
          </div>
          <div className="text-center text-3xl">{user.name}</div>
          <div className="text-center text-3xl mb-10">{user.email}</div>
        </div>
      ))}
    </div>
  );
};

export default Home;
