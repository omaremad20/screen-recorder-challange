import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import AppLayout from "./AppLayout";
import Home from "./features/home/Home";
import Loader from "./ui/Loader";

const ScreenRecorder = lazy(() =>
  import("./features/screen-recorder/ScreenRecorder")
);
const NotFound = lazy(() => import("./features/errors/NotFound"));
const ErrorBoundry = lazy(() => import("./features/errors/ErrorBoundry"));

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
        index: true,
        errorElement: <ErrorBoundry />,
      },
      {
        path: "/home",
        element: <Home />,
        errorElement: <ErrorBoundry />,
      },
      {
        path: "/screen-recorder",
        element: <ScreenRecorder />,
        errorElement: <ErrorBoundry />,
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  return (
    <>
      <Suspense fallback={<Loader />}>
        <RouterProvider router={router} />
      </Suspense>
    </>
  );
}

export default App;
