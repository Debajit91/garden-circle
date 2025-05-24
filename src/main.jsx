import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./app.css";

import { RouterProvider } from "react-router";
import router from "./Routes/router.jsx";
import AuthProvider from "./Provider/AuthProvider.jsx";
import { Toaster } from "react-hot-toast";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      
        <Toaster position="top-center" />
        <RouterProvider router={router} />
     
    </AuthProvider>
  </StrictMode>
);
