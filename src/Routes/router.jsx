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


const router = createBrowserRouter([
    {
        path: "/",
        Component: HomeLayouts,
        children: [
            {
                path: "/",
                loader: ()=> fetch('http://localhost:3000/gardeners/active'),
                Component: Home,
                hydrateFallbackElement: <Loader/> 
            },
            {
                path: "explore-gardeners",
                Component: ExploreGardeners
            },
            {
                path: "browse-tips",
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
                Component: Login
            },
            {
                path: "/auth/signup",
                Component: SignUp
            },
            {
                path: "/auth/garden-tip",
                Component: GardenTip
            },
            {
                path: "/auth/my-tip",
                Component: MyTip
            }
        ]
    },
    {
        path: "*",
        Component: ErrorPage,
    }
])

export default router;