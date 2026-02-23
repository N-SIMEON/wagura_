import { AlignJustify } from "lucide-react";
import { Button } from "../ui/button";
import { useDispatch } from "react-redux";
import { logoutUser } from "@/store/auth-slice";
import AvatarProfile from "../common/AvatarProfile";
import { useEffect } from "react";
import socket from "@/lib/socket/socket";
import NotificationBell from "../common/NotificationBell";
import { addNotification } from "@/store/admin/order-slice/notification-slice";

function AdminHeader({ setOpen }) {
  const dispatch = useDispatch();

  function handleLogout() {
    dispatch(logoutUser());
    localStorage.removeItem("token");
  }

  useEffect(() => {
    socket.on("connect", () => {
      console.log("Connected to socket:", socket.id);
    });

    socket.on("order:new", (order) => {
      console.log("🔥 New order received:", order);

      // 🔔 Add notification to Redux
      dispatch(
        addNotification({
          message: `New Order: $${order.totalAmount} — ${order.orderStatus}`,
          data: order,
        })
      );

      // Optional: refresh orders
      if (typeof fetchOrders === "function") fetchOrders();
    });

    return () => {
      socket.off("order:new");
      socket.off("connect");
      socket.off("disconnect");
    };
  }, [dispatch]);

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-background border-b">
      <Button onClick={() => setOpen(true)} className="lg:hidden sm:block">
        <AlignJustify />
      </Button>

      <div className="flex items-center gap-4 ml-auto">
        <NotificationBell />
        <AvatarProfile />
      </div>
    </header>
  );
}

export default AdminHeader;
