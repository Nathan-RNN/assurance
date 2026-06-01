import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function Home() {
  return (
    <div className="grid grid-cols-10">
      <div className="self-start sticky top-0 col-span-2">
        <Sidebar />
      </div>
      <div className="col-span-8">
        <Outlet />
      </div>
    </div>
  );
}
