// client/src/routes/Routes.jsx
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import Home from "../pages/Home.jsx";
import AllArticles from "../pages/AllArticles.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import PostArticle from "../pages/PostArticle.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/articles", element: <AllArticles /> },
      { path: "/post-article", element: <PostArticle /> }, // We'll protect this inside the component
    ],
  },
  // Standalone routes without the main layout
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
]);

export default router;