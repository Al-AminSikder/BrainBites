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

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/articles", element: <AllArticles /> },
      { path: "/article/:id", element: <ArticleDetails /> },
      { path: "/login", element: <Login /> },        // <-- moved inside children
      { path: "/register", element: <Register /> },  // <-- moved inside children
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
  // Standalone catch-all (for 404s not matched above)
  { path: "*", element: <NotFound /> }
]);

export default router;