import React from "react";
import useAuth from "../hooks/useAuth/useAuth";
import CircleLoading from "../components/Loading/CircleLoading";
import { Navigate, useLocation } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    <CircleLoading></CircleLoading>;
  }

  if (!user) {
    return (
      <Navigate state={{ from: location.pathname }} to={"/auth"}></Navigate>
    );
  }
  return children;
};

export default PrivateRoute;
