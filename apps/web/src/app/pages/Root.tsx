import { Outlet, Link, useLocation } from "react-router";
import { Package, Users, Home } from "lucide-react";
import { DataProvider, useData } from "../context/DataContext";

function ConnectionBanner() {
  const { error, loading, refresh } = useData();
  if (!error) return null;
  return (
    <div className="bg-red-50 border-b border-red-200 px-6 py-3 text-sm text-red-800 flex items-center justify-between">
      <span>Cannot reach the API: {error}</span>
      <button
        onClick={() => void refresh()}
        disabled={loading}
        className="ml-4 rounded-md border border-red-300 px-3 py-1 text-red-700 hover:bg-red-100 disabled:opacity-50"
      >
        {loading ? "Retrying…" : "Retry"}
      </button>
    </div>
  );
}

export default function Root() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <DataProvider>
      <div className="flex h-screen bg-gray-50">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900">OrderFlow</h1>
            <p className="text-sm text-gray-500">Management System</p>
          </div>
          <nav className="px-4 space-y-2">
            <Link
              to="/"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive("/") && location.pathname === "/"
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Home className="w-5 h-5" />
              <span>Dashboard</span>
            </Link>
            <Link
              to="/clients"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive("/clients")
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Users className="w-5 h-5" />
              <span>Clients</span>
            </Link>
            <Link
              to="/orders"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive("/orders")
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Package className="w-5 h-5" />
              <span>Orders</span>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <ConnectionBanner />
          <Outlet />
        </main>
      </div>
    </DataProvider>
  );
}
