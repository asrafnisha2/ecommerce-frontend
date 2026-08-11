import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axiosInstance.get("/orders");

        setOrders(response.data.orders || []);
      } catch (error) {
        console.error("Orders error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load orders"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>

          <p className="mt-4 text-gray-600">
            Loading your orders...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-sm border p-6 max-w-md w-full text-center">
          <div className="text-4xl mb-3">⚠️</div>

          <h2 className="text-xl font-semibold text-gray-900">
            Unable to load orders
          </h2>

          <p className="text-red-600 mt-2">
            {error}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            My Orders
          </h1>

          <p className="mt-2 text-gray-600">
            View and track your orders
          </p>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">

        {orders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border p-10 text-center">

            <div className="text-5xl mb-4">
              🛍️
            </div>

            <h2 className="text-2xl font-semibold text-gray-800">
              No orders yet
            </h2>

            <p className="text-gray-500 mt-2 mb-6">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/products"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Start Shopping
            </Link>

          </div>
        ) : (
          <div className="space-y-6">

            {orders.map((order) => (

              <div
                key={order._id}
                className="bg-white rounded-xl shadow-sm border overflow-hidden"
              >

                <div className="bg-gray-50 border-b px-5 py-4">

                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

                    <div>
                      <p className="text-sm text-gray-500">
                        Order ID
                      </p>

                      <p className="font-semibold text-gray-900 break-all">
                        {order._id}
                      </p>
                    </div>

                    <div>
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                          order.status === "delivered"
                            ? "bg-green-100 text-green-700"
                            : order.status === "shipped"
                            ? "bg-blue-100 text-blue-700"
                            : order.status === "cancelled"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {order.status || "Confirmed"}
                      </span>
                    </div>

                  </div>

                </div>

                <div className="p-5">

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">

                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-gray-500">
                        Total Amount
                      </p>

                      <p className="text-2xl font-bold text-green-600 mt-1">
                        ₹{order.totalAmount}
                      </p>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-gray-500">
                        Order Date
                      </p>

                      <p className="text-lg font-semibold text-gray-800 mt-1">
                        {order.createdAt
                          ? new Date(
                              order.createdAt
                            ).toLocaleDateString()
                          : "N/A"}
                      </p>
                    </div>

                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Order Items
                  </h3>

                  <div className="space-y-3">

                    {order.items?.map(
                      (item, index) => (

                        <div
                          key={
                            item._id || index
                          }
                          className="border rounded-lg p-4"
                        >

                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">

                            <div>
                              <h4 className="font-semibold text-gray-900">
                                {item.name}
                              </h4>

                              <p className="text-sm text-gray-500 mt-1">
                                Quantity: {item.quantity}
                              </p>
                            </div>

                            <div className="text-lg font-semibold text-gray-800">
                              ₹{item.price}
                            </div>

                          </div>

                        </div>

                      )
                    )}

                  </div>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default Orders;