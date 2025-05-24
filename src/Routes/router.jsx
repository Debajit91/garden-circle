import { createBrowserRouter } from "react-router";
import HomeLayouts from "../Layouts/HomeLayouts";
import Home from "../Pages/Home";
import ExploreGardeners from "../Pages/ExploreGardeners";
import BrowseTips from "../Pages/BrowseTips";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../Pages/Login";
import SignUp from "../Pages/SignUp";
import GardenTip from "../Pages/GardenTip";
import MyTip from "../Pages/MyTip";
import ErrorPage from "../Pages/ErrorPage";
import Loader from "../Components/Loader";
import PrivateRoute from "../Provider/PrivateRoute";
import TipDetails from "../Pages/TipDetails";
import UpdateTip from "../Pages/UpdateTip";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayouts,
    children: [
      {
        path: "/",
        loader: () => fetch("https://gardencircle.vercel.app/gardeners/active"),
        Component: Home,
        hydrateFallbackElement: <Loader />,
      },
      {
        path: "explore-gardeners",
        Component: ExploreGardeners,
      },
      {
        path: "browse-tips",
        loader: () => fetch("https://gardencircle.vercel.app/sharedTips"),
        hydrateFallbackElement: <Loader />,
        Component: BrowseTips,
      },
    ],
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "/auth/login",
        Component: Login,
      },
      {
        path: "/auth/signup",
        Component: SignUp,
      },
      {
        path: "/auth/garden-tip",
        element: (
          <PrivateRoute>
            <GardenTip></GardenTip>
          </PrivateRoute>
        ),
      },
      {
        path: "/auth/my-tip",
        element: (
          <PrivateRoute>
            <MyTip></MyTip>
          </PrivateRoute>
        ),
      },
      {
        path: "/auth/update-tip/:id",
        element: (
          <PrivateRoute>
            <UpdateTip></UpdateTip>
          </PrivateRoute>
        ),
      },
      {
        path: "/auth/tip-details/:id",
        element: (
          <PrivateRoute>
            <TipDetails></TipDetails>
          </PrivateRoute>
        ),
        loader: ({params}) =>
          fetch(`https://gardencircle.vercel.app/sharedTips/${params.id}`),
      },
    ],
  },

  {
    path: "*",
    Component: ErrorPage,
  },
]);

export default router;
