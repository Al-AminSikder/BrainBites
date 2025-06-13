// client/src/routes/Routes.jsx
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import Home from "../pages/Home.jsx";
import AllArticles from "../pages/AllArticles.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import PostArticle from "../pages/PostArticle.jsx";
import MyArticles from "../pages/MyArticles.jsx"; // <-- Add this
// import ArticleDetails from "../pages/ArticleDetails.jsx"; // <-- Add this
// import NotFound from "../pages/NotFound.jsx"; // <-- Add this
import PrivateRoute from "./PrivateRoute.jsx"; // <-- Add thiss

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    // errorElement: <NotFound />, // <-- Add custom error page for the layout
    children: [
      { path: "/", element: <Home /> },
      { path: "/articles", element: <AllArticles /> },
      // { path: "/article/:id", element: <ArticleDetails /> }, // <-- Add this
      {
        path: "/post-article",
        element: <PrivateRoute><PostArticle /></PrivateRoute>,
      },
      {
        path: "/my-articles",
        element: <PrivateRoute><MyArticles /></PrivateRoute>, // <-- Add this
      },
    ],
  },
  // Standalone routes
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
]);

export default router;