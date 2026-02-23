import { Bell } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { markAsRead } from "@/store/admin/order-slice/notification-slice";

export default function NotificationBell() {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const notifications = useSelector((state) => state.notifications.list);
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="relative p-2 rounded-full hover:bg-accent"
      >
        <Bell />
        {unread > 0 && (
          <span className="absolute top-0 right-0 bg-red-500 text-white
                text-xs w-4 h-4 rounded-full flex items-center justify-center">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-72 bg-white border shadow-md rounded-xl p-3 z-50">
          <h3 className="font-semibold text-sm mb-2">Notifications</h3>

          {notifications.length === 0 ? (
            <p className="text-xs text-muted-foreground">No notifications</p>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => dispatch(markAsRead(n.id))}
                className={`p-2 rounded mb-1 cursor-pointer ${
                  n.read ? "bg-gray-50" : "bg-blue-50"
                }`}
              >
                {n.message}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
