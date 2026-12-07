import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleSignOut = () => {
    logout().then((res) => {
      console.log(res);
      navigate("/auth");
    });
  };
  return (
    <div className="navbar min-h-13 md:min-h-16 fixed top-0 border-b border-gray-50 left-0 z-50 w-full font-mono backdrop-blur-md bg-white transition-all duration-300">
      <div className="flex gap-10">
        <NavLink to={"/"}>ashepashe</NavLink>
        {user ? (
          <Link onClick={handleSignOut} className="text-rose-500">
            Sign Out
          </Link>
        ) : (
          <NavLink to={"/auth"}>Sign Up</NavLink>
        )}
      </div>
    </div>
  );
};

export default Navbar;
