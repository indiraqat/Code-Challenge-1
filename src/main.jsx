import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import CatalogPage from "./CatalogPage";
import { catalogLoader } from "./loader";
import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <CatalogPage />,
    loader: catalogLoader,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);