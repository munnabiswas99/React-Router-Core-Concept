import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { createBrowserRouter, RouterProvider } from "react-router"; // ✅ use react-router-dom
import Root from "./components/root/Root.jsx";
import Home from "./components/home/Home.jsx";
import Mobiles from "./components/Mobiles/mobiles.jsx";
import laptops from "./components/laptops/laptops.jsx";
import Users1 from "./components/Users/Users1.jsx";
import UserDetails from "./components/User/UserDetails.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "mobiles", Component: Mobiles },
      { path: "laptops", Component: laptops },
      {
        path: "users1",
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
        Component: Users1
      },
      {
        path: "user/:userID",
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userID}`),
        Component: UserDetails
      }
    ],
  },
  {
    path: "about",
    element: <div>I am a web developer</div>,
  },

  {
    path: "contact",
    element: <div>01615102299</div>,
  },

  {
    path: "app",
    element: <App></App>,
  },

  {
    path: "app2",
    Component: App,
  },
  {
    path:'*',
    element: <h4>404 Not Found</h4>
  }
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
