import { Outlet, useNavigate } from "react-router-dom";
import { Menu, ShoppingCart, Heart, Package, User, Home, Search } from "lucide-react";
import { useState } from "react";

function ShoppingDashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const menu = [
    { label: "Home", icon: <Home size={20} />, path: "/shop/home" },
    { label: "Search", icon: <Search size={20} />, path: "/shop/search" },
    { label: "My Orders", icon: <Package size={20} />, path: "/shop/orders" },
    { label: "Wishlist", icon: <Heart size={20} />, path: "/shop/wishlist" },
    { label: "Cart", icon: <ShoppingCart size={20} />, path: "/shop/checkout" },
    { label: "My Account", icon: <User size={20} />, path: "/shop/account" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* MOBILE HEADER */}
      <header className="fixed top-0 w-full flex items-center justify-between bg-white shadow-md px-4 py-3 z-40 lg:hidden">
        <button onClick={() => setSidebarOpen(true)}>
          <Menu size={26} />
        </button>
        <h1
          onClick={() => navigate("/shop/home")}
          className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-red-500 cursor-pointer"
        >
          MagasinGo
        </h1>
        <ShoppingCart
          size={26}
          onClick={() => navigate("/shop/checkout")}
          className="cursor-pointer"
        />
      </header>

      {/* SIDEBAR */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 p-5 transform
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        transition-transform duration-300 lg:translate-x-0 lg:static`}
      >
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
          MagasinGo
        </h1>

        <nav className="mt-8 space-y-2">
          {menu.map((m) => (
            <div
              key={m.label}
              onClick={() => {
                navigate(m.path);
                setSidebarOpen(false);
              }}
              className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 text-gray-700 font-medium"
            >
              {m.icon}
              {m.label}
            </div>
          ))}
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-4 lg:ml-64 pt-20 lg:pt-6">
        <Outlet />
      </main>
    </div>
  );
}

export default ShoppingDashboardLayout;
