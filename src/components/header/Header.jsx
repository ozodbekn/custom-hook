import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
const Header = () => {
  const { pathname } = useLocation();
  const isPink = pathname === "/about" || pathname === "/contact";
  return (
    <header
      className={` w-full mt-0 text-white ${
        isPink ? " bg-slate-900" : " bg-gray-400"
      } flex h-16 items-center gap-4`}
    >
      <NavLink
        className={({ isActive }) =>
          `uppercase ${isActive ? "text-green-500 underline" : ""}`
        }
        to={"/"}
      >
        Home
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          `uppercase ${isActive ? "text-green-500 underline" : ""}`
        }
        to={"/about"}
      >
        About
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          `uppercase ${isActive ? "text-green-500 underline" : ""}`
        }
        to={"/contact"}
      >
        Contact
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          `uppercase ${isActive ? "text-green-500 underline" : ""}`
        }
        to={"/posts"}
      >
        Posts
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          `uppercase ${isActive ? "text-green-500 underline" : ""}`
        }
        to={"/signup"}
      >
        Sign Up
      </NavLink>
    </header>
  );
};

export default Header;
