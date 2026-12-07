import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import RootLayout from "../layout/RootLayout/RootLayout";
import Home from "../pages/home/Home/Home";
import AuthLayout from "../layout/AuthLayout/AuthLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
    ],
  },
  {
    path: "/auth",
    Component: AuthLayout,
  },
]);
