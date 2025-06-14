import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import Home from "../pages/Home.jsx";
import AllArticles from "../pages/AllArticles.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import PostArticle from "../pages/PostArticle.jsx";
import MyArticles from "../pages/MyArticles.jsx";
import ArticleDetails from "../pages/ArticleDetails.jsx";
import NotFound from "../pages/NotFound.jsx";
import PrivateRoute from "./PrivateRoute.jsx";
import MyProfile from "../pages/MyProfile.jsx"; // <-- import MyProfile

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/articles", element: <AllArticles /> },
      { path: "/article/:id", element: <ArticleDetails /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      {
        path: "/post-article",
        element: <PrivateRoute><PostArticle /></PrivateRoute>,
      },
      {
        path: "/my-articles",
        element: <PrivateRoute><MyArticles /></PrivateRoute>,
      },
      {
        path: "/my-profile", // <-- add this line for the profile page
        element: <PrivateRoute><MyProfile /></PrivateRoute>,
      },
    ],
  },
  { path: "*", element: <NotFound /> }
]);

export default router;