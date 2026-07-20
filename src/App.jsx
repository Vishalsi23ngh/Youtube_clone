import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Feed from "./components/Feed";
import VideoPlayer from "./components/VideoPlayer";
import { AppProvider, useApp } from "./context/AppContext";

// Layout for Home & Search: Includes the Sidebar
const LayoutWithSidebar = () => {
  const { isSidebarOpen } = useApp();

  return (
    <div className="bg-[#0f0f0f] text-white min-h-screen font-sans">
      <Navbar />
      {/* Container below fixed navbar */}
      <div className="flex pt-16 h-screen w-full overflow-hidden">
        {isSidebarOpen && <Sidebar />}
        <main className="flex-1 min-w-0 overflow-y-auto">
          <Outlet /> 
        </main>
      </div>
    </div>
  );
};

// Layout for Video Player: NO Sidebar
const LayoutWithoutSidebar = () => {
  return (
    <div className="bg-[#0f0f0f] text-white min-h-screen font-sans">
      <Navbar />
      <main className="pt-16 min-h-screen">
        <Outlet />
      </main>
    </div>
  );
};

const router = createBrowserRouter([
  {
    // Routes that need the Sidebar
    element: <LayoutWithSidebar />,
    children: [
      { path: "/", element: <Feed /> },
      { path: "/search/:searchTerm", element: <Feed /> },
    ]
  },
  {
    // Routes that DO NOT need the Sidebar
    element: <LayoutWithoutSidebar />,
    children: [
      { path: "/video/:videoId", element: <VideoPlayer /> }
    ]
  }
]);

export default function App() {
  return (
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  );
}