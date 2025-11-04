import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AppLayout from './layout.tsx'
import "./styles/global.css"

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import HomePage from './pages/home.page.tsx';
import UserPage from './pages/user.page.tsx';
import BlogsPage from './pages/blogs.page.tsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "users",
        element: <UserPage />
      },
      {
        path: "blogs",
        element: <BlogsPage />
      },

    ]
  },

]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />

  </StrictMode>,
)
