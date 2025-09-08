import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./home";
import About from "./about";
import MainLayout from "./layout";
import Contact from "./contact";
import ProductDetail from "./product-detail";
import Users from "./user";
import UserDetails from "./user-datail";
import Posts from "./posts";
import SignUp from "./signup";

const AppRouter = () => {
  return (
    // v5
    // <React.Fragment> vs <></>
    <React.Fragment>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/users" element={<Users />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/users/:id" element={<UserDetails />} />
        </Route>
        <Route path="/signup" element={<SignUp />} />
        <Route
          path="/*"
          element={
            <div className="uppercase text-center">
              <h1 className="text-3xl">404 not found</h1>
            </div>
          }
        />
      </Routes>
    </React.Fragment>
  );
};

export default AppRouter;
