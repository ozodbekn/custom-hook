import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const  Users = () => {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://dummyjson.com/users")
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  console.log(data?.users);

  return (
    <div className="grid grid-cols-3 gap-5 m-5 cursor-pointer">
      {data?.users?.map((user) => (
        <div
          className="bg-gray-100 shadow rounded-2xl hover:bg-green-400"
          onClick={() => navigate(`/users/${user.id}`)}
          key={user.id}
        >
          <div>
            <img
              className="mx-auto"
              loading="lazy"
              src={user.image}
              alt={user.firstName}
            />
          </div>
          <div className="text-center text-3xl">{user.lastName}</div>
          <div className="text-center text-3xl mb-10">AGE: {user.age}</div>
        </div>
      ))}
    </div>
  );
};

export default Users;
