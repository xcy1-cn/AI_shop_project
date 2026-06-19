import { useRoutes } from "react-router-dom";
import HomePage from "@/pages/Home";
import CartPage from "@/pages/Cart";
import NotFoundPage from "@/pages/NotFound";
import GoodDetail from "@/pages/Detail";
import User from "@/pages/User";
import Layout from "@/pages/Layout";
import Login from "@/pages/Login";
import AiRecommend from "@/components/AiRecommend";
import Category from "@/pages/Category";
import Checkout from "@/pages/Checkout";
import CheckoutPage from "@/pages/Checkout";
import CheckoutResultPage from "@/pages/CheckoutResult";

const Router = () => {
  return useRoutes([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <HomePage /> },
        { path: "/cart", element: <CartPage /> },
        {
          path: "/category",
          element: <Category />,
        },
        // { path: "login", element: <Login /> },
        { path: "/user", element: <User /> },
        { path: "/aiRecommend", element: <AiRecommend /> },
        // { path: "category", element: <Category /> },
        // { path: "search", element: <Search /> },
        // { path: "/address", element: <PythonAPI /> },
      ],
    },
    // {
    //   path: "/",
    //   element: <HomePage />,
    // },
    // {
    //   path: "/cart",
    //   element: <CartPage />,
    // },
    {
      path: "/goodDetail",
      element: <GoodDetail />,
    },
    {
      path: "/checkout",
      element: <Checkout />,
    },
    {
      path: "/checkout/result",
      element: <CheckoutResultPage />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    // {
    //   path: "/user",
    //   element: <User />,
    // },
    {
      path: "/notFound",
      element: <NotFoundPage />,
    },
  ]);
};

export default Router;
