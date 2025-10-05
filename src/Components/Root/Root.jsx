import React from "react";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import { Outlet } from "react-router";
import Sidebar from "../SideBar/Sidebar";

const Root = () => {
  return (
    <div className="max-w-[1040px] mx-auto p-5">
      <Header></Header>
      <div className="min-h-[calc(100vh-286px)] flex gap-10 py-20">
        <Sidebar></Sidebar>
        <Outlet></Outlet>
      </div>

      <Footer></Footer>
    </div>
  );
};

export default Root;
