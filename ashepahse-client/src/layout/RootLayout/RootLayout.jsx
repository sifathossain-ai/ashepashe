import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../../components/shared/Navbar/Navbar";

const RootLayout = () => {
  return (
    <div className="">
      <Navbar />
      <main className="flex items-center justify-center">
        <div className="w-full sm:w-2/3 md:w-1/2 lg:w-2/5">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default RootLayout;
