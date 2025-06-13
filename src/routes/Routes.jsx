// src/routes/Routes.jsx
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import Home from "../pages/Home.jsx";
import AllArticles from "../pages/AllArticles.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import PostArticle from "../pages/PostArticle.jsx";
import MyArticles from "../pages/MyArticles.jsx";
import ArticleDetails from "../pages/ArticleDetails.jsx"; // <-- Add this import
import NotFound from "../pages/NotFound.jsx"; // <-- Add this import
import PrivateRoute from "./PrivateRoute.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />, // <-- Uncomment and ensure this points to your NotFound component
    children: [
      { path: "/", element: <Home /> },
      { path: "/articles", element: <AllArticles /> },
      { path: "/article/:id", element: <ArticleDetails /> }, // <-- Uncomment/Add this
      {
        path: "/post-article",
        element: <PrivateRoute><PostArticle /></PrivateRoute>,
      },
      {
        path: "/my-articles",
        element: <PrivateRoute><MyArticles /></PrivateRoute>,
      },
    ],
  },
  // Standalone routes (will not have Navbar/Footer from MainLayout)
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  // Catch-all route for paths outside MainLayout that don't match login/register
  { path: "*", element: <NotFound /> } // This catches any direct unmatched paths
]);

export default router;