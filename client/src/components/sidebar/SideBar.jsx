import React from "react";
import "./SideBar.css";
import { IoMenu } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
function SideBar() {
  return (
    <div className="sidebar">
      <div className="sidebar-top">
        <IoMenu />
        <CiSearch />
      </div>
    </div>
  );
}

export default SideBar;
