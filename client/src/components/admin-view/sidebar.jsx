import {
  BadgeCheck,
  ChartNoAxesCombined,
  FeatherIcon,
  LayoutDashboard,
  ShoppingBasket,
} from "lucide-react";
import { Fragment } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { useSelector } from "react-redux";

const adminSidebarMenuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/admin/dashboard",
    icon: <LayoutDashboard />,
    showFor: ["admin", "seller", "manager"], // visible for these roles
  },
  {
    id: "featured",
    label: "featured",
    path: "/admin/featured",
    icon: <FeatherIcon />,
    showFor: ["admin"],
  },
  {
    id: "products",
    label: "Products",
    path: "/admin/products",
    icon: <ShoppingBasket />,
    showFor: ["admin", "seller"],
  },
  {
    id: "orders",
    label: "Orders",
    path: "/admin/orders",
    icon: <BadgeCheck />,
    showFor: ["admin"],
  },
  {
    id: "myOrders",
    label: "My shoppings",
    path: "/ct/orders",
    icon: <BadgeCheck />,
    showFor: ["admin","customer"],
  },
];


function MenuItems({ setOpen }) {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((state) => state.auth.user);
  const role = user?.role || 'customer'
  const visibleMenu = adminSidebarMenuItems.filter(item =>
    item.showFor.includes(role)
  );

  return (
    <ul className="space-y-1">
    {/* <ul className="mt-8 flex-col flex gap-2"> */}
      {visibleMenu.map((menuItem) => (
        <li
          key={menuItem.id}
          onClick={() => {
            navigate(menuItem.path);
            setOpen ? setOpen(false) : null;
          }}
          className={`flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg cursor-pointer transition-colors
          ${location.pathname === menuItem.path
            ? 'bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-white'
            : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'}
        `} 
          >
          {menuItem.icon}
          <span>{menuItem.label}</span>
        </li>
      ))}
    </ul>
  );
}

function AdminSideBar({ open, setOpen }) {
  const navigate = useNavigate();

  return (
    <Fragment>
    {/* Mobile Sidebar */}
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="left" className="w-64 p-0 bg-white dark:bg-zinc-900">
        <div className="flex flex-col h-full">
          <div className="flex items-center gap-3 px-6 py-5 border-b dark:border-zinc-700">
            <ChartNoAxesCombined size={24} className="text-primary" />
            <h1 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-yellow-500 to-red-500">
        MagasinGo
        </h1>
          </div>
          <nav className="flex-1 px-4 py-4 overflow-y-auto">
            <MenuItems setOpen={setOpen} />
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  
    {/* Desktop Sidebar */}
    <aside className="hidden lg:flex w-64 flex-col bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-700">
      <div
        onClick={() => navigate("/admin/dashboard")}
        className="flex items-center gap-3 px-6 py-5 cursor-pointer border-b dark:border-zinc-700"
      >
        <ChartNoAxesCombined size={24} className="text-primary" />
        <h1 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-yellow-500 to-red-500">
        MagasinGo
        </h1>

      </div>
      <nav className="flex-1 px-4 py-4">
        <MenuItems />
      </nav>
    </aside>
  </Fragment>
  
  );
}

export default AdminSideBar;
