import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Dialog } from "../ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import ShoppingOrderDetailsView from "./order-details";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllOrdersByUserId,
  getOrderDetails,
  resetOrderDetails,
} from "@/store/shop/order-slice";
import { Badge } from "../ui/badge";

function ShoppingOrders() {
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { orderList, orderDetails } = useSelector((state) => state.shopOrder);

  function handleFetchOrderDetails(id) {
    dispatch(getOrderDetails(id));
  }

  useEffect(() => {
    if (user?.id) {
      dispatch(getAllOrdersByUserId(user.id));
    }
  }, [dispatch, user?.id]);

  useEffect(() => {
    if (orderDetails !== null) setOpenDetailsDialog(true);
  }, [orderDetails]);

  const statusColor = {
    confirmed: "bg-green-500/20 text-green-700",
    rejected: "bg-red-500/20 text-red-700",
    pending: "bg-yellow-500/20 text-yellow-700",
  };

  return (
    <Card className="shadow-xl border rounded-2xl overflow-hidden">
      <CardHeader className="border-b pb-5 bg-gray-50">
        <CardTitle className="text-2xl font-extrabold">
          Your Orders
        </CardTitle>
        <p className="text-sm text-gray-500 mt-1">
          Track your orders, payments & delivery updates
        </p>
      </CardHeader>

      <CardContent className="p-0">
        {/* Responsive Scroll */}
        <div className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="font-semibold">Order ID</TableHead>
                <TableHead className="font-semibold">Date</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
                <TableHead className="font-semibold">Total</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {orderList && orderList.length > 0 ? (
                orderList.map((item) => (
                  <TableRow
                    key={item._id}
                    className="hover:bg-gray-100/50 transition cursor-pointer"
                  >
                    <TableCell>
                      <span className="font-mono text-sm text-gray-700">
                        {item._id.slice(0, 10)}...
                      </span>
                    </TableCell>

                    <TableCell className="text-gray-600">
                      {item.orderDate.split("T")[0]}
                    </TableCell>

                    <TableCell>
                      <Badge
                        className={`px-3 py-1 capitalize rounded-full ${statusColor[item.orderStatus] || "bg-gray-200 text-gray-700"}`}
                      >
                        {item.orderStatus}
                      </Badge>
                    </TableCell>

                    <TableCell className="font-semibold text-gray-800">
                      ${item.totalAmount}
                    </TableCell>

                    <TableCell className="text-right">
                      <Dialog
                        open={openDetailsDialog}
                        onOpenChange={() => {
                          setOpenDetailsDialog(false);
                          dispatch(resetOrderDetails());
                        }}
                      >
                        <Button
                          onClick={() => handleFetchOrderDetails(item._id)}
                          className="rounded-lg px-4 py-2 bg-black text-white hover:bg-gray-800 transition"
                        >
                          View Details
                        </Button>
                        <ShoppingOrderDetailsView orderDetails={orderDetails} />
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                // EMPTY STATE
                <TableRow>
                  <TableCell colSpan={5} className="py-12 text-center">
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/7486/7486742.png"
                      alt="empty"
                      className="w-20 mx-auto opacity-70"
                    />
                    <p className="text-gray-500 mt-3">No orders found yet.</p>
                    <Button className="mt-4 bg-black text-white px-6">
                      Start Shopping
                    </Button>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

export default ShoppingOrders;
