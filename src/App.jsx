// import {
//   createBrowserRouter,
//   Navigate,
//   RouterProvider,
// } from "react-router-dom";

// // layouts
// import PublicLayout from "./layouts/PublicLayout";
// import AdminLayout from "./layouts/AdminLayout";
// import AuthLayout from "./layouts/AuthLayout";

// // public pages
// import Home from "./pages/public/Home";
// import PostDetail from "./pages/public/PostDetail";
// import Posts from "./pages/public/Posts";
// import PostCard2 from "./pages/public/PostCard2";

// // auth page
// import Login from "./pages/auth/Login";

// // admin pages
// import Dashboard from "./pages/admin/Dashboard";
// import CreatePost from "./pages/admin/CreatePost";

// function ProtectedRoute({ children }) {
//   const token = localStorage.getItem("token");
//   if (!token) {
//     return <Navigate to="/auth" replace />;
//   }
//   return children;
// }

// const routes = createBrowserRouter([
//   {
//     path: "/",
//     element: <PublicLayout />,
//     children: [
//       {
//         index: true,
//         element: <Home />,
//       },
//       {
//         path: "posts",
//         element: <Posts />,
//       },
//       {
//         path: "postDetail",
//         element: <PostDetail />,
//       },
//       {
//         path: "explore-posts",
//         element: <PostCard2 />,
//       },
//     ],
//   },
//   {
//     path: "/auth",
//     element: <AuthLayout />,
//     children: [
//       {
//         index: true,
//         element: <Login />,
//       },
//     ],
//   },
//   {
//     path: "/admin",
//     element: (
//       <ProtectedRoute>
//         <AdminLayout />
//       </ProtectedRoute>
//     ),
//     children: [
//       {
//         index: true,
//         element: <Dashboard />,
//       },
//       {
//         path: "create",
//         element: <CreatePost />,
//       },
//     ],
//   },
// ]);

// function App() {
//   return <RouterProvider router={routes} />;
// }

// export default App;

import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

// layouts
import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";
import AuthLayout from "./layouts/AuthLayout";

// public pages
import Home from "./pages/public/Home";
import PostDetail from "./pages/public/PostDetail";
import Posts from "./pages/public/Posts";
import PostCard2 from "./pages/public/PostCard2";

// auth page
import Login from "./pages/auth/Login";

// admin pages
import Dashboard from "./pages/admin/Dashboard";
import CreatePost from "./pages/admin/CreatePost";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/auth" replace />;
  }
  return children;
}

const routes = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "posts",
        element: <Posts />,
      },
      {
        path: "postDetail",
        element: <PostDetail />,
      },
      {
        path: "explore-posts",
        element: <PostCard2 />,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Login />,
      },
    ],
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "create",
        element: <CreatePost />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={routes} />;
}

export default App;
