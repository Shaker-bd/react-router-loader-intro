import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./Components/Home/Home.jsx";
import Root from "./Components/Root/Root.jsx";

import Laptops from "./Components/Laptops/Laptops.jsx";
import Users from "./Components/Users/Users.jsx";
import UserDetails from "./Components/UserDetails/UserDetails.jsx";
import AboutUs from "./Components/AboutUs/AboutUs.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { path: "/home", Component: Home },
      { index: true, Component: Home },
      {
        path: "/aboutus",
        loader: () => fetch("https://jsonplaceholder.typicode.com/posts"),
        Component: AboutUs,
      },
      { path: "/laptops", Component: Laptops },
      {
        path: "/users",
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        Component: Users,
      },
      {
        path: "/users/:id",
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`),
        Component: UserDetails,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
